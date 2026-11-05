'use client'

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

const LoadingContext = createContext({ ready: true, tasks: new Set<symbol>() })

export function useSiteReady() {
  return useContext(LoadingContext).ready
}

/** Register initial data until its result (or fallback) has committed to the DOM. */
export function useInitialLoadTask(pending: boolean) {
  const { tasks, ready } = useContext(LoadingContext)
  useLayoutEffect(() => {
    if (!pending || ready) return
    const task = Symbol()
    tasks.add(task)
    return () => {
      tasks.delete(task)
    }
  }, [pending, ready, tasks])
}

export default function SitePreloader({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<'loading' | 'leaving' | 'ready'>('loading')
  const [progress, setProgress] = useState(0)
  const tasks = useRef(new Set<symbol>()).current
  const content = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let stopped = false
    let finishing = false
    let fontsReady = false
    let stableTicks = 0
    let exitTimer: ReturnType<typeof setTimeout> | undefined
    const images = new Map<string, boolean>()
    const cleanups = new Set<() => void>()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Set inert only with JS enabled, so the server-rendered page remains usable without JS.
    if (content.current) content.current.inert = true

    void document.fonts.ready.then(() => {
      fontsReady = true
    })

    const trackImage = (img: HTMLImageElement) => {
      // Also promote duplicate image elements; the browser shares their cached resource.
      img.loading = 'eager'
      const source = img.currentSrc || img.src
      if (!source || images.has(source)) return
      images.set(source, false)
      stableTicks = 0
      const settle = () => {
        cleanup()
        if (!stopped) images.set(source, true)
      }
      const loaded = () => {
        void img
          .decode()
          .catch(() => {})
          .then(settle)
      }
      const cleanup = () => {
        img.removeEventListener('load', loaded)
        img.removeEventListener('error', settle)
        cleanups.delete(cleanup)
      }
      cleanups.add(cleanup)
      img.addEventListener('load', loaded, { once: true })
      img.addEventListener('error', settle, { once: true })
      if (img.complete) {
        if (img.naturalWidth) loaded()
        else settle()
      }
    }

    const finish = (complete: boolean) => {
      if (finishing || stopped) return
      finishing = true
      clearInterval(poll)
      clearTimeout(deadline)
      cleanups.forEach((cleanup) => cleanup())
      if (complete) setProgress(100)
      setPhase('leaving')
      exitTimer = setTimeout(
        () => {
          if (stopped) return
          if (content.current) content.current.inert = false
          document.body.style.overflow = oldOverflow
          setPhase('ready')
        },
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300,
      )
    }

    const poll = setInterval(() => {
      if (document.readyState === 'loading') return
      // Wait for data to commit before collecting images from the final catalog.
      if (tasks.size === 0) {
        document
          .querySelectorAll<HTMLImageElement>('[data-site-content] img, [data-site-preloader] img')
          .forEach((img) => {
            if (!img.closest('[data-preload-ignore]')) trackImage(img)
          })
      }
      const settled = [...images.values()].filter(Boolean).length
      // Reserve the last 10% until data, fonts and the final image list have settled.
      const imageProgress = images.size ? (settled / images.size) * 50 : tasks.size === 0 ? 50 : 0
      const next = 10 + (fontsReady ? 10 : 0) + (tasks.size === 0 ? 20 : 0) + imageProgress
      setProgress((previous) => Math.max(previous, next))
      if (fontsReady && tasks.size === 0 && settled === images.size) {
        if (++stableTicks >= 2) finish(true)
      } else stableTicks = 0
    }, 100)
    // Include the exit animation in the 12-second maximum blocking time.
    const deadline = setTimeout(() => finish(false), 11_700)

    return () => {
      stopped = true
      clearInterval(poll)
      clearTimeout(deadline)
      clearTimeout(exitTimer)
      cleanups.forEach((cleanup) => cleanup())
      document.body.style.overflow = oldOverflow
      if (content.current) content.current.inert = false
    }
  }, [tasks])

  return (
    <LoadingContext.Provider value={{ ready: phase === 'ready', tasks }}>
      <div ref={content} data-site-content aria-busy={phase !== 'ready'}>
        {children}
      </div>
      {phase !== 'ready' && (
        <div data-site-preloader className="site-preloader" data-leaving={phase === 'leaving'}>
          <div className="site-preloader-content">
            <img
              src="/images/logo/kaylee-logo-nau.png"
              alt="Kaylee Beauty Studio"
              width={200}
              fetchPriority="high"
            />
            <div
              className="site-preloader-track"
              role="progressbar"
              aria-label="Đang tải trang"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.floor(progress)}
            >
              <div
                className="site-preloader-fill"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </div>
      )}
      <noscript>
        <style>{`html:has(.site-preloader){overflow:auto}.site-preloader{display:none!important}[data-site-content] *{opacity:1!important;transform:none!important}`}</style>
      </noscript>
    </LoadingContext.Provider>
  )
}

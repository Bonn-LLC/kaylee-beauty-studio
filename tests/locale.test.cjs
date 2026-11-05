const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { test } = require('node:test')
const { runInNewContext } = require('node:vm')
const ts = require('typescript')

const filename = join(__dirname, '../lib/locale.ts')
const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  fileName: filename,
})
const exportsObject = {}
runInNewContext(outputText, { exports: exportsObject, URLSearchParams }, { filename })
const {
  DEFAULT_LOCALE,
  LOCALE_PARAM,
  LOCALE_STORAGE_KEY,
  isLocale,
  resolveLocale,
  isLocalizedPathname,
  withLocale,
} = exportsObject

test('uses stable language and storage keys', () => {
  assert.equal(DEFAULT_LOCALE, 'vi')
  assert.equal(LOCALE_PARAM, 'lang')
  assert.equal(LOCALE_STORAGE_KEY, 'kaylee.locale')
})

test('accepts only supported locale values', () => {
  for (const value of ['vi', 'en']) assert.equal(isLocale(value), true)
  for (const value of [null, undefined, '', 'fr', 'EN', ' vi ', 0, {}]) {
    assert.equal(isLocale(value), false)
  }
})

for (const [urlLocale, savedLocale, expected] of [
  [null, null, 'vi'],
  [null, 'en', 'en'],
  [null, 'vi', 'vi'],
  ['en', 'vi', 'en'],
  ['vi', 'en', 'vi'],
  ['en', null, 'en'],
  ['fr', 'en', 'en'],
  ['', 'vi', 'vi'],
  ['EN', null, 'vi'],
  [null, 'invalid', 'vi'],
  ['invalid', 'invalid', 'vi'],
]) {
  test(`resolves URL ${JSON.stringify(urlLocale)} and storage ${JSON.stringify(savedLocale)} to ${expected}`, () => {
    assert.equal(resolveLocale(urlLocale, savedLocale), expected)
  })
}

test('limits language synchronization to bilingual public pages', () => {
  for (const pathname of [
    '/',
    '/dat-lich',
    '/dat-lich/',
    '/dich-vu',
    '/dich-vu/',
    '/dich-vu/anime-douyin',
    '/dich-vu/anime-douyin/',
  ]) {
    assert.equal(isLocalizedPathname(pathname), true, pathname)
  }
  for (const pathname of [
    '/bill/booking-token',
    '/api/services',
    '/images/logo.png',
    '/robots.txt',
    '/unknown',
    '/dich-vu/anime-douyin/edit',
  ]) {
    assert.equal(isLocalizedPathname(pathname), false, pathname)
  }
})

test('adds and replaces language on internal page destinations', () => {
  assert.equal(withLocale('/', 'vi'), '/?lang=vi')
  assert.equal(withLocale('/dat-lich', 'en'), '/dat-lich?lang=en')
  assert.equal(withLocale('/dich-vu?lang=vi', 'en'), '/dich-vu?lang=en')
  assert.equal(withLocale('/dich-vu/anime-douyin', 'en'), '/dich-vu/anime-douyin?lang=en')
})

test('preserves unrelated query values and fragments', () => {
  const result = withLocale(
    '/dat-lich?ref=campaign&tag=one&tag=two&name=Kaylee%20Studio#booking',
    'en',
  )
  const url = new URL(result, 'https://example.test')
  assert.equal(url.searchParams.get('ref'), 'campaign')
  assert.deepEqual(url.searchParams.getAll('tag'), ['one', 'two'])
  assert.equal(url.searchParams.get('name'), 'Kaylee Studio')
  assert.equal(url.searchParams.get('lang'), 'en')
  assert.equal(url.hash, '#booking')
  assert.equal(withLocale('/dat-lich#booking?step=2', 'vi'), '/dat-lich?lang=vi#booking?step=2')
})

test('normalizes duplicate parameters and is idempotent', () => {
  const result = withLocale('/dat-lich?lang=en&ref=campaign&lang=vi#booking', 'en')
  assert.equal(result, '/dat-lich?lang=en&ref=campaign#booking')
  assert.equal(withLocale(result, 'en'), result)
})

test('leaves external links, assets, API and invoice URLs untouched', () => {
  for (const href of [
    'https://www.tiktok.com/@kaylee.beautystu',
    'https://example.test/dat-lich',
    '//example.test/dat-lich',
    '/\\example.test/dat-lich',
    'mailto:hello@example.test',
    'tel:+84123456789',
    '#booking',
    '/bill/booking-token?view=receipt#total',
    '/api/services',
    '/images/lashes/anime-douyin.jpg',
  ]) {
    assert.equal(withLocale(href, 'en'), href)
  }
})

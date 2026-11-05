import type { Metadata } from 'next'
import DatLichClient from './dat-lich-client'
import { SITE_URL } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Đặt lịch',
  description:
    'Đặt lịch nối mi, nail tại Kaylee Beauty Studio — chọn dịch vụ, chọn ngày giờ, nhận xác nhận nhanh chóng. Bảo hành 3 ngày cho mọi bộ mi nối.',
  alternates: { canonical: '/dat-lich' },
  openGraph: {
    title: 'Đặt lịch | Kaylee Beauty Studio',
    description:
      'Đặt lịch nối mi, nail online tại Kaylee Beauty Studio — nhanh chóng, bảo hành 3 ngày.',
    url: `${SITE_URL}/dat-lich`,
  },
}

export default function DatLichPage() {
  return <DatLichClient />
}

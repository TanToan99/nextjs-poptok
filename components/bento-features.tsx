import { BentoCard, BentoGrid } from '@/components/magicui/bento-grid'
import {
  BellIcon,
  CalendarIcon,
  FileTextIcon,
  GlobeIcon,
  InputIcon,
  Share1Icon,
  CopyIcon,
  BookmarkIcon,
} from '@radix-ui/react-icons'

const features = [
  {
    Icon: CopyIcon,
    name: 'Quản lý design',
    description: 'Đội ngũ design chuyên nghiệp design nhanh chóng',
    href: '/login',
    cta: 'Learn more',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3',
  },
  {
    Icon: InputIcon,
    name: 'Quản lý shops',
    description: 'Quản lý nhiều shop cùng một lúc với dashboard hiển thị đầy đủ thông tin',
    href: '/login',
    cta: 'Bắt đầu ngay',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3',
  },
  {
    Icon: GlobeIcon,
    name: 'Fulfillment tự động',
    description:
      'Hệ thống kết nối với nhiều nhà fulfill để tự động hoá quá trình fulfill giảm thiểu sai sót và tiết kiệm thời gian',
    href: '/login',
    cta: 'Learn more',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4',
  },
  {
    Icon: BookmarkIcon,
    name: 'Phân quyền',
    description: 'Phân quyền cho nhiều team nhỏ lẻ, quản lý doanh thu, đơn,..',
    href: '/login',
    cta: 'Learn more',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2',
  },
  {
    Icon: BellIcon,
    name: 'Cập nhật thời gian thực',
    description:
      'Hệ thống cập nhật đơn, thông báo telegram, tự động hoá mọi quá trình theo thời gian thực',
    href: '/login',
    cta: 'Learn more',
    background: '',
    className: 'lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4',
  },
]

export async function BentoDemo() {
  return (
    <BentoGrid className="lg:grid-rows-3">
      {features.map((feature) => (
        <BentoCard key={feature.name} {...feature} />
      ))}
    </BentoGrid>
  )
}

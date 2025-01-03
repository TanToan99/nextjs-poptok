import { BentoCard, BentoGrid } from '@/components/magicui/bento-grid'
import {
  DesignIcon,
  FulfillIcon,
  PremissionIcon,
  ShopIcon,
  UpdateRealtimeIcon,
} from './social-icons/icons'

const features = [
  {
    Icon: ShopIcon,
    name: 'Quản Lý Shops',
    description: 'Quản lý nhiều shop cùng một lúc với dashboard hiển thị đầy đủ thông tin',
    href: '/login',
    cta: 'Bắt đầu ngay',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'col-span-4 row-span-2',
  },
  {
    Icon: DesignIcon,
    name: 'Quản Lý Design',
    description: 'Đội ngũ design chuyên nghiệp design nhanh chóng',
    href: '/login',
    cta: 'Learn more',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'col-span-4 row-span-2',
  },
  {
    Icon: PremissionIcon,
    name: 'Phân quyền',
    description: 'Phân quyền cho nhiều team nhỏ lẻ, quản lý doanh thu, đơn',
    href: '/login',
    cta: 'Learn more',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'col-span-4 row-span-2',
  },
  {
    Icon: FulfillIcon,
    name: 'Fulfillment Tự Động',
    description:
      'Hệ thống kết nối với nhiều nhà fulfill để tự động hoá quá trình fulfill giảm thiểu sai sót và tiết kiệm thời gian',
    href: '/login',
    cta: 'Learn more',
    background: <img className="absolute -right-20 -top-20 opacity-60" />,
    className: 'lg:col-start-3 col-span-4 row-span-2',
  },
  {
    Icon: UpdateRealtimeIcon,
    name: 'Cập Nhật Thời Gian Thực',
    description:
      'Hệ thống cập nhật đơn, thông báo telegram, tự động hoá mọi quá trình theo thời gian thực',
    href: '/login',
    cta: 'Learn more',
    background: '',
    className: 'col-start-3 lg:col-start-7 col-span-4 row-span-2',
  },
]

export async function BentoDemo() {
  return (
    <BentoGrid className="grid-cols-8 lg:grid-cols-12">
      {features.map((feature) => (
        <BentoCard key={feature.name} {...feature} />
      ))}
    </BentoGrid>
  )
}

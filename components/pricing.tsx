'use client'

import Link from 'next/link'

import ShinyButton from '@/components/magicui/shiny-button'
import SocialIcon from './social-icons'
import { ArrowRightIcon, TrailerIcon, VerifyIcon } from './social-icons/icons'

export default function PricingPage() {
  return (
    <section className="container flex flex-col gap-6 text-white md:max-w-[64rem] md:py-2">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[7fr_4fr]">
        <div className="space-y-2 pb-2 pt-6 md:space-y-5">
          <h1 className="md:leading-14 font-heading text-3xl leading-9 tracking-tight dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl">
            Bảng Giá
          </h1>
          <h3 className="font-heading text-xl sm:text-2xl">ALL IN ONE</h3>
          <p className="sm:text-md max-w-[85%]">Mở khoá tất cả tính năng cho shop của bạn</p>
          <div className="grid grid-cols-1 gap-3 text-sm md:grid-cols-2">
            <ul className="space-y-3">
              <li className="flex items-center border-b">
                <VerifyIcon /> Đồng bộ thời gian thực
              </li>
              <li className="flex items-center border-b">
                <VerifyIcon /> Fulfill tự động
              </li>
              <li className="flex items-center border-b">
                <VerifyIcon /> Dashboard phân tích đánh giá
              </li>
              <li className="flex items-center">
                <VerifyIcon /> Quản lý Payouts
              </li>
            </ul>
            <ul className="space-y-3">
              <li className="flex items-center border-b">
                <VerifyIcon /> Chốt sổ doanh thu
              </li>
              <li className="flex items-center border-b">
                <VerifyIcon /> Thông báo telegram
              </li>
              <li className="flex items-center">
                <VerifyIcon /> Hỗ trợ 24/7
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 md:max-w-[58rem]">
          <div className="flex flex-col gap-4 text-center">
            <div className="flex flex-col items-center md:flex-row md:items-center md:justify-center">
              <h4 className="font-heading flex items-baseline text-8xl">
                <span className="text-4xl font-normal">$</span> 3.99
              </h4>
            </div>
            <div className="flex items-center justify-center gap-4">
              <p className="text-sm font-medium">/Shop/Tháng</p>
              <Link href="https://tiktok.poptok.net">
                <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black transition hover:bg-gray-200">
                  Dùng thử miễn phí ngay
                  <ArrowRightIcon className="h-5 w-5" />
                </button>
              </Link>
            </div>
            <div className="flex items-center justify-center gap-4">
              <TrailerIcon />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

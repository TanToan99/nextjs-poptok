'use client'

import Link from 'next/link'

import ShinyButton from '@/components/magicui/shiny-button'
import SocialIcon from './social-icons'
import { ArrowRightIcon, TrailerIcon, VerifyIcon } from './social-icons/icons'

export default function PricingPage() {
  return (
    <>
      {/* <section className="container flex flex-col gap-6 text-white md:max-w-[64rem]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[7fr_4fr]">
          <div className="pb-2">
            <h1 className="text-center text-4xl font-bold leading-10 tracking-tight text-white sm:text-5xl sm:leading-10 md:text-left md:text-6xl">
              UNLOCK
            </h1>
            <h3 className="font-heading md:text-md pt-5 text-center text-sm md:text-left xl:text-2xl">
              ALL IN ONE
            </h3>
            <p className="md:text-md text-center text-sm md:text-left xl:text-xl">
              Mở khoá tất cả tính năng cho shop của bạn
            </p>
          </div>

          <div className="mx-auto flex w-full flex-col gap-4 md:max-w-[58rem]">
            <div className="flex flex-col gap-4 text-center">
              <div className="flex flex-col items-center md:flex-row md:items-center md:justify-center">
                <h4 className="flex items-baseline text-9xl font-bold">
                  <span className="mt-4 self-start text-4xl font-bold leading-none">$</span>
                  3.99
                </h4>
              </div>
              <div className="flex flex-col items-center justify-center gap-4 lg:flex-row">
                <p className="text-sm font-medium">/Shop/Tháng</p>
                <Link href="https://tiktok.poptok.net">
                  <button className="md:text-md flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs text-black transition hover:bg-gray-200">
                    Dùng thử miễn phí ngay
                    <ArrowRightIcon className="h-5 w-5" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container flex flex-col gap-6 text-white md:max-w-[64rem]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[7fr_4fr]">
          <div className="space-y-2 pb-2 md:space-y-5">
            <div className="grid grid-cols-1 gap-3 px-8 text-sm md:grid-cols-2 xl:px-0">
              <ul className="space-y-3 md:pr-10">
                <li className="flex items-center border-b">
                  <VerifyIcon /> Đồng bộ thời gian thực
                </li>
                <li className="flex items-center border-b">
                  <VerifyIcon /> Fulfill tự động
                </li>
                <li className="flex items-center border-b">
                  <VerifyIcon /> Dashboard phân tích đánh giá
                </li>
                <li className="flex items-center border-b md:border-none">
                  <VerifyIcon /> Quản lý Payouts
                </li>
              </ul>
              <ul className="space-y-3 md:pr-10">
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
              <TrailerIcon />
            </div>
          </div>
        </div>
      </section> */}
    </>
  )
}

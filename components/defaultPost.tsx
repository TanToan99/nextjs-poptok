'use client'

import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'
import {
  ArrowRightIcon,
  Banner,
  CaseStudyIcon,
  FeedbackIcon,
  TrackingIcon,
} from './social-icons/icons'

export default function DefaultPost() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Cuộn một cách mượt mà
    })
  }

  return (
    <section className="relative mx-3 mb-6 mt-20 min-h-[600px] overflow-hidden rounded-lg bg-blue-600 lg:mx-0 lg:mt-0 lg:py-10">
      <div className="absolute inset-0 z-0">
        <Banner className="h-full w-full" />
      </div>

      <div className="md:text-md absolute left-0 top-10 z-10  flex translate-x-[10%] transform rounded-full border border-white py-1 pl-2 pr-4 text-xs text-white md:translate-x-[20%] lg:left-64 lg:top-32 lg:translate-x-[0%]">
        <CaseStudyIcon />
        <p className="ml-2 mt-1">
          Từ tracking thủ công
          <br /> đến quản lý tự động
        </p>
      </div>

      <div className="md:text-md absolute bottom-10 right-0 z-10 mr-2 flex translate-x-[0%] transform rounded-full border border-white py-1 pl-2 pr-4 text-xs text-white md:right-64  md:translate-x-1/2 lg:translate-x-[0%]">
        <TrackingIcon />
        <p className="ml-2 mt-1 ">
          Case study từ 200+ đang tăng
          <br />
          trưởng cùng hệ thống POPTOK
        </p>
      </div>

      <div className="relative z-10 mt-10 flex flex-col items-center justify-center py-20 text-center text-white lg:mt-20">
        <h1 className="mb-4 w-6/12 text-4xl font-extrabold sm:w-9/12 md:w-7/12 md:text-6xl lg:text-6xl">
          Hướng Dẫn Chi Tiết Thêm Shop Vào Hệ Thống Quản Lý POPTOK
        </h1>
        <Link href="https://tiktok.poptok.net">
          <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black transition hover:bg-gray-200 dark:bg-black dark:text-blue-600">
            Xem ngay hướng dẫn
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </Link>
      </div>
    </section>
  )
}

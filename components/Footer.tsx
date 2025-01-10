'use client'

import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'
import { ArrowTopIcon, FeedbackIcon } from './social-icons/icons'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Cuộn một cách mượt mà
    })
  }

  return (
    <footer className=" mx-3 px-0 lg:mx-0">
      <div className="container mx-auto mt-5 flex flex-col justify-between rounded-xl bg-white px-10 dark:bg-zinc-900 md:flex-row">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[7fr_4fr]">
          <div className="space-y-2 pb-2 pt-6 md:space-y-5">
            <h5 className="md:leading-14 font-heading text-xl font-bold leading-9 tracking-tight dark:text-gray-100 sm:text-xl sm:leading-10 md:text-4xl">
              Giữ kết nối để được ưu tiên trải nghiệm các tính năng mới và các sự kiện hỗ trợ của
              chúng tôi.
            </h5>
            <div className="flex space-x-4">
              <SocialIcon kind="facebook" href="https://www.facebook.com/poptok.net" />
              <SocialIcon kind="telegram" href="https://www.facebook.com/poptok.net" />
            </div>
          </div>

          <div className="mx-auto flex w-full flex-col gap-4 md:max-w-[58rem]">
            <div className="flex items-center justify-center gap-4">
              <FeedbackIcon />
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto my-5 flex flex-col justify-between rounded-full bg-white p-4 dark:bg-zinc-900 md:flex-row">
        <div className="ml-4 text-sm text-black dark:text-white md:mb-0">
          <div className="flex space-x-2">
            <div>{`© ${new Date().getFullYear()}`}</div>
            <div>
              <Link href="/"> {siteMetadata.title}</Link>
            </div>
          </div>
          <div>Developed by @{siteMetadata.author}</div>
        </div>
        <div className="mr-4 mt-2 flex hidden flex-row justify-center space-x-2 text-sm md:block md:justify-end">
          <Link href="/policy" className="text-gray-500 dark:text-gray-400">
            Chính sách
          </Link>
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
          <a
            onClick={(e) => {
              e.preventDefault() // Ngừng hành vi mặc định của liên kết
              scrollToTop() // Cuộn lên đầu trang
            }}
            className="flex inline-flex cursor-pointer text-black dark:text-white"
          >
            Trở về đầu trang
            <ArrowTopIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}

import ListLayout from '@/layouts/ListLayoutWithTags'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import { ArrowRightIcon, Banner } from '../../components/social-icons/icons'
import Link from 'next/link'

const POSTS_PER_PAGE = 5

export const metadata = genPageMetadata({ title: 'Blog' })

export default function BlogPage() {
  const posts = allCoreContent(sortPosts(allBlogs))
  const pageNumber = 1
  const initialDisplayPosts = posts.slice(
    POSTS_PER_PAGE * (pageNumber - 1),
    POSTS_PER_PAGE * pageNumber
  )
  const pagination = {
    currentPage: pageNumber,
    totalPages: Math.ceil(posts.length / POSTS_PER_PAGE),
  }

  return (
    <>
      <section className="relative mb-6  min-h-[600px] overflow-hidden rounded-lg bg-blue-600 lg:py-10">
        <div className="absolute inset-0 z-0">
          <Banner className="h-full w-full" />
        </div>

        <div className="border-white-100 absolute bottom-10 right-64 z-10 mb-10 hidden translate-x-full transform rounded-full border px-5 py-2 transition-transform duration-300 dark:border-gray-600 md:block md:translate-x-1/2 lg:translate-x-[30%]">
          Case study từ 200+ đang tăng<br></br>
          trưởng cùng hệ thống POPTOK
        </div>

        {/* Revenue Chart */}
        <div className="border-white-100 absolute left-10 top-32 z-10 mb-10 hidden translate-x-full transform rounded-full border px-5 py-2 transition-transform duration-300 dark:border-gray-600 md:block md:translate-x-1/2 lg:translate-x-[30%]">
          Từ tracking thủ công<br></br>
          đến quản lý tự động
        </div>

        <div className="relative z-10 mt-32 flex flex-col items-center justify-center py-20 text-center text-white">
          <h1 className="mb-4 w-11/12 text-xl font-extrabold sm:w-9/12 md:w-7/12 md:text-3xl lg:text-6xl">
            Hướng Dẫn Chi Tiết Thêm Shop Vào Hệ Thống Quản Lý POPTOK
          </h1>
          <Link href="https://tiktok.poptok.net">
            <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black transition hover:bg-gray-200">
              Xem ngay hướng dẫn
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </Link>
        </div>
      </section>
      <ListLayout
        posts={posts}
        initialDisplayPosts={initialDisplayPosts}
        pagination={pagination}
        title="Bài viết & Hướng dẫn"
      />
    </>
  )
}

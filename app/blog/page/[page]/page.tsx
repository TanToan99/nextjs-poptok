import ListLayout from '@/layouts/ListLayoutWithTags'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import {
  ArrowRightIcon,
  Banner,
  CaseStudyIcon,
  TrackingIcon,
} from '../../../../components/social-icons/icons'
import Link from 'next/link'

const POSTS_PER_PAGE = 5

export const generateStaticParams = async () => {
  const totalPages = Math.ceil(allBlogs.length / POSTS_PER_PAGE)
  const paths = Array.from({ length: totalPages }, (_, i) => ({ page: (i + 1).toString() }))

  return paths
}

export default function Page({ params }: { params: { page: string } }) {
  const posts = allCoreContent(sortPosts(allBlogs))
  const pageNumber = parseInt(params.page as string)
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
            <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black transition hover:bg-gray-200">
              Xem ngay hướng dẫn
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </Link>
        </div>
      </section>
      <div className="container mt-6 space-y-6 rounded-lg bg-slate-50 bg-white py-8 dark:bg-zinc-900 md:py-12 lg:py-10 ">
        <ListLayout
          posts={posts}
          initialDisplayPosts={initialDisplayPosts}
          pagination={pagination}
          title="Bài viết & Hướng dẫn"
        />
      </div>
    </>
  )
}

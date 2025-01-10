import ListLayout from '@/layouts/ListLayoutWithTags'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import {
  ArrowRightIcon,
  Banner,
  CaseStudyIcon,
  TrackingIcon,
} from '../../components/social-icons/icons'
import Link from 'next/link'
import DefaultPost from '../../components/defaultPost'

const POSTS_PER_PAGE = 6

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
      <DefaultPost />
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

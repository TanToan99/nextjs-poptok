/* eslint-disable jsx-a11y/anchor-is-valid */
'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'
import { ArrowLeftIcon, ArrowRightIcon, HeaderPost } from '../components/social-icons/icons'

import Image from '@/components/Image'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}
function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname.split('/')[1]

  const getHref = (page: number) => (page === 1 ? `/${basePath}/` : `/${basePath}/page/${page}`)

  return (
    <div className="flex items-center justify-center space-y-2 pb-8 pt-6 md:space-y-5">
      <nav className="flex items-center space-x-2">
        {/* Nút Previous */}
        <button
          className={`rounded-full p-2 ${
            currentPage === 1
              ? 'cursor-not-allowed opacity-50'
              : 'hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 '
          }`}
          disabled={currentPage === 1}
        >
          {currentPage > 1 ? (
            <Link href={getHref(currentPage - 1)} aria-label="Previous page">
              <ArrowLeftIcon className="h-5 w-5" />
            </Link>
          ) : (
            <ArrowLeftIcon className="h-5 w-5" />
          )}
        </button>

        {/* Các trang */}
        <div className="flex items-center space-x-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Link
              key={page}
              href={getHref(page)}
              className={`rounded-full px-3 py-1 ${
                currentPage === page
                  ? 'bg-poptok-600 text-white'
                  : ' text-gray-800 hover:bg-poptok-600 dark:text-gray-300 dark:hover:bg-poptok-600'
              }`}
            >
              {page}
            </Link>
          ))}
        </div>

        {/* Nút Next */}
        <button
          className={`rounded-full  p-2 ${
            currentPage === totalPages
              ? 'cursor-not-allowed opacity-50'
              : 'hover:bg-poptok-600 dark:hover:text-white'
          }`}
          disabled={currentPage === totalPages}
        >
          {currentPage < totalPages ? (
            <Link href={getHref(currentPage + 1)} aria-label="Next page">
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          ) : (
            <ArrowRightIcon className="h-5 w-5" />
          )}
        </button>
      </nav>
    </div>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <>
      <div className="flex flex-col items-start divide-y divide-gray-200 dark:divide-gray-700 md:flex-row md:space-x-6 md:divide-y-0">
        <div className="flex max-w-lg flex-wrap">
          {tagKeys.length === 0 && 'No tags found.'}
          {sortedTags.map((t) => {
            return (
              <div key={t} className="mb-2 mr-5 mt-2">
                <Tag text={t} />
                <Link
                  href={`/tags/${slug(t)}`}
                  className="-ml-2 text-sm font-semibold uppercase text-gray-600 active:bg-poptok-600 dark:text-gray-300"
                  aria-label={`View posts tagged ${t}`}
                ></Link>
              </div>
            )
          })}
        </div>
      </div>

      <div>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-2 xl:gap-8">
          {displayPosts.map((post) => {
            const { slug, date, title, images, tags } = post

            const displayImage =
              images && images.length > 0 ? images[0] : '/static/images/introduce.png'
            return (
              <li key={slug}>
                <article className="min-h-[300px] rounded-xl border border-gray-100 dark:border-gray-800">
                  {' '}
                  {/* Adjust the height as needed */}
                  <div className="space-y-2 xl:grid xl:grid-cols-1 xl:items-baseline xl:space-y-0">
                    {/* Hình ảnh mặc định (SVG) */}
                    <div className="relative h-52 w-full ">
                      <Image
                        src={displayImage}
                        alt={title}
                        fill
                        className="rounded-t-xl object-cover"
                      />
                    </div>

                    <div className="space-y-2 p-3  xl:col-span-1">
                      <div className="min-h-[25px] space-y-6">
                        <div>
                          <h2 className="text-xl font-bold leading-8 tracking-tight">
                            <Link
                              href={`/blog/${slug}`}
                              className="capitalize text-gray-900 dark:text-gray-100"
                            >
                              {title}
                            </Link>
                          </h2>
                        </div>
                      </div>
                      <div className="flex flex-wrap">
                        {tags.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs font-medium leading-6 md:text-base">
                        <Link
                          href={`/blog/${slug}`}
                          className="text-gray-500 hover:text-poptok-600"
                          aria-label={`Read more: "${title}"`}
                        >
                          Đọc thêm &rarr;
                        </Link>

                        <dl>
                          <dd className="text-base font-medium leading-6 text-poptok-600">
                            <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
        {pagination && pagination.totalPages > 1 && (
          <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
        )}
      </div>
    </>
  )
}

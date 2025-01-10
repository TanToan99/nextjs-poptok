'use client'

import Link from 'next/link'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '../data/siteMetadata'
import Tag from './Tag'
import { HeaderPost } from './social-icons/icons'
import Image from '@/components/Image'

const MAX_DISPLAY = 8

export default function PostsPage({ posts }) {
  return (
    <>
      <div className="relative text-center">
        <div className="space-y-2 rounded-br-lg bg-white p-6 dark:bg-zinc-900 md:space-y-5">
          <h1 className="md:leading-14 text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl">
            Bài Viết Hướng Dẫn
          </h1>
        </div>
      </div>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-10">
        {!posts.length && 'No posts found.'}
        {posts.slice(0, MAX_DISPLAY).map((post, index) => {
          const { slug, date, title, images, tags } = post
          const displayImage =
            images && images.length > 0 ? images[0] : '/static/images/introduce.png'
          return (
            <li key={slug}>
              <article className="min-h-[250px] rounded-xl border border-gray-100 dark:border-gray-800">
                {/* Adjust the height as needed */}
                <div className="space-y-2 xl:grid xl:grid-cols-1 xl:items-baseline xl:space-y-0">
                  <div className="relative h-36 w-full ">
                    <Image
                      src={displayImage}
                      alt={title}
                      fill
                      className="rounded-t-xl object-cover"
                    />
                  </div>

                  <div className="space-y-2 p-3  xl:col-span-1">
                    <div className="min-h-[70px] space-y-6">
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

      {posts.length > MAX_DISPLAY && (
        <div className="flex justify-end text-base font-medium leading-6">
          <Link
            href="/blog"
            className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
            aria-label="All posts"
          >
            All Posts &rarr;
          </Link>
        </div>
      )}
    </>
  )
}

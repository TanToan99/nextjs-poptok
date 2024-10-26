import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import NewsletterForm from 'pliny/ui/NewsletterForm'
import { BentoDemo } from '../components/bento-features'
import ShineBorder from '../components/magicui/shine-border'
import { BorderBeam } from '../components/magicui/border-beam'
import { buttonVariants } from '../components/ui/button'
import { cn } from '../lib/utils'
import PricingPage from '../components/pricing'
import Image from 'next/image';

const MAX_DISPLAY = 5

export default function Home({ posts }) {
  return (
    <>
      <section className="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-10">
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="md:sm-20 container mt-0 flex max-w-[64rem] flex-col items-center gap-4 text-center sm:mb-10 md:mt-20 lg:mb-20">
            {/* <Link
            href="https://twitter.com/kathanmehtaa"
            className="rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium"
            target="_blank"
          > */}

            <ShineBorder
              className="absolute bg-muted px-4 py-1.5 text-center text-lg font-medium capitalize"
              color={['#A07CFE', '#FE8FB5', '#FFBE7B']}
            >
              TiktokShop All In One ✨
            </ShineBorder>

            {/* </Link> */}

            <h1 className="font-heading mt-20 text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
              TIKTOK SHOP MANAGEMENTS
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Cung cấp dịch vụ thương mại điện tử chuyên nghiệp cho người bán và người sáng tạo để
              giúp họ phát triển mạnh mẽ trên TikTok Shop.
            </p>
            <div className="space-x-4">
              <Link
                href="https://tiktok.poptok.net/login"
                className={cn(buttonVariants({ size: 'lg' }))}
              >
                Bắt đầu
              </Link>
              <a
                href="/#features"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'mt-sm-2')}
              >
                Khám phá tính năng
              </a>
            </div>
          </div>
          <div className="relative mx-auto flex flex-col items-center justify-center overflow-hidden rounded-xl md:overflow-auto lg:max-w-[1000px] lg:overflow-auto">
            <Image
              src="/static/images/darkoutput.png"
              alt="Hero image showcasing the theme" // Make it more descriptive
              className="hidden overflow-hidden rounded-[inherit] border object-contain shadow-lg dark:block md:overflow-auto lg:max-w-[1000px] lg:overflow-auto"
              layout="responsive" // Optional: Adjust layout as needed
              width={500} // Set width according to your design
              height={300} // Set height according to your design
            />

            <Image
              src="/static/images/darkoutput.png"
              alt="Hero image showcasing the theme" // Make it more descriptive
              className="block overflow-hidden rounded-[inherit] border object-contain shadow-lg dark:hidden md:overflow-auto lg:max-w-[1000px] lg:overflow-auto"
              layout="responsive" // Optional: Adjust layout as needed
              width={500} // Set width according to your design
              height={300} // Set height according to your design
            />

            <BorderBeam size={250} />
          </div>
        </div>
      </section>
      <section
        id="features"
        className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-10"
      >
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <h1 className="md:leading-14 text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl">
            Features
          </h1>
        </div>
        <BentoDemo />
      </section>
      <section
        id="pricing"
        className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-10"
      >
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <h1 className="md:leading-14 text-3xl  font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-center md:text-6xl">
            Pricing
          </h1>
        </div>
        <PricingPage />
      </section>
      <div className="container divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <h1 className="md:leading-14 text-3xl  font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl">
            Posts
          </h1>
          <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
            Bài viết - Hướng dẫn sử dụng hệ thống
          </p>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {!posts.length && 'No posts found.'}
          {posts.slice(0, MAX_DISPLAY).map((post) => {
            const { slug, date, title, summary, tags } = post
            return (
              <li key={slug} className="py-12">
                <article>
                  <div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
                    <dl>
                      <dt className="sr-only">Published on</dt>
                      <dd className="text-base font-medium leading-6 text-gray-500 dark:text-gray-400">
                        <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                      </dd>
                    </dl>
                    <div className="space-y-5 xl:col-span-3">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-2xl font-bold leading-8 tracking-tight">
                            <Link
                              href={`/blog/${slug}`}
                              className="text-gray-900 dark:text-gray-100"
                            >
                              {title}
                            </Link>
                          </h2>
                          <div className="flex flex-wrap ">
                            {tags.map((tag) => (
                              <Tag key={tag} text={'#' + tag} />
                            ))}
                          </div>
                        </div>
                        <div className="prose max-w-none text-gray-500 dark:text-gray-400">
                          {summary}
                        </div>
                      </div>
                      <div className="text-base font-medium leading-6">
                        <Link
                          href={`/blog/${slug}`}
                          className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                          aria-label={`Read more: "${title}"`}
                        >
                          Đọc thêm &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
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
      {/* {siteMetadata.newsletter?.provider && (
        <div className="flex items-center justify-center pt-4">
          <NewsletterForm />
        </div>
      )} */}
    </>
  )
}

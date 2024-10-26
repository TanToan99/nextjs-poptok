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

const MAX_DISPLAY = 5

export default function Home({ posts }) {
  return (
    <>
      <section
        className="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-10">
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">

          <div className="mt-0 md:mt-20 container flex max-w-[64rem] flex-col items-center gap-4 text-center sm:mb-10 lg:mb-20 md:sm-20">
            {/* <Link
            href="https://twitter.com/kathanmehtaa"
            className="rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium"
            target="_blank"
          > */}


            <ShineBorder
              className="text-center capitalize bg-muted px-4 py-1.5 text-lg font-medium absolute"
              color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
            >
              TiktokShop All In One ✨
            </ShineBorder>

            {/* </Link> */}

            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl mt-20">
              TIKTOK SHOP MANAGEMENTS
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Cung cấp dịch vụ thương mại điện tử chuyên nghiệp cho người bán và người sáng tạo để giúp họ phát triển mạnh mẽ trên TikTok Shop.
            </p>
            <div className="space-x-4">
              <Link href="https://tiktok.poptok.net/login" className={cn(buttonVariants({ size: "lg" }))}>
                Bắt đầu
              </Link>
              <a
                href="/#features"

                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-sm-2")}
              >
                Khám phá tính năng
              </a>
            </div>
          </div>
          <div className="relative rounded-xl mx-auto justify-center flex flex-col items-center lg:max-w-[1000px] overflow-hidden md:overflow-auto lg:overflow-auto">
            <img
              src="/static/images/darkoutput.png"
              alt="Hero Image"
              className="hidden lg:max-w-[1000px]  rounded-[inherit] border object-contain shadow-lg dark:block overflow-hidden md:overflow-auto lg:overflow-auto"
            />
            <img
              src="/static/images/darkoutput.png"
              alt="Hero Image"
              className="block lg:max-w-[1000px]  rounded-[inherit] border object-contain shadow-lg dark:hidden overflow-hidden md:overflow-auto lg:overflow-auto"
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
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
            Features
          </h1>
        </div>
        <BentoDemo />
      </section>
      <section
        id="features"
        className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-10"
      >
         <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <h1 className="text-3xl font-extrabold  md:text-center leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
            Pricing
          </h1>
        </div>
        <PricingPage />
      </section>
      <div className="container divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <h1 className="text-3xl font-extrabold  leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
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
                              href={`/blogs/${slug}`}
                              className="text-gray-900 dark:text-gray-100"
                            >
                              {title}
                            </Link>
                          </h2>
                          <div className="flex flex-wrap ">
                            {tags.map((tag) => (
                              <Tag key={tag} text={"#"+tag} />
                            ))}
                          </div>
                        </div>
                        <div className="prose max-w-none text-gray-500 dark:text-gray-400">
                          {summary}
                        </div>
                      </div>
                      <div className="text-base font-medium leading-6">
                        <Link
                          href={`/blogs/${slug}`}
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

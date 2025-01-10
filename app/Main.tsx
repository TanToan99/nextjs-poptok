import Link from '@/components/Link'
import { BentoDemo } from '../components/bento-features'
import PricingPage from '../components/pricing'
import PostsPage from '../components/Posts'
import {
  ArrowRightIcon,
  Banner,
  OrderBanner,
  OrderLayoutBanner,
  RevChart,
  TotalRev,
} from '../components/social-icons/icons'

const MAX_DISPLAY = 5

export default function Home({ posts }) {
  return (
    <>
      <div className="mx-3 lg:mx-0">
        <section className="container relative mb-6 mt-24 min-h-[600px] space-y-6 overflow-hidden rounded-lg bg-poptok-500 lg:py-10">
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <Banner className="h-full w-full" />
          </div>

          {/* Order Banner in Bottom-Right */}
          <div className="absolute bottom-10 right-10 z-10 mb-10 translate-x-[65%] scale-75 transform rounded-lg border border-gray-100 bg-white transition-transform duration-300 hover:translate-x-[25%] dark:border-gray-600 dark:bg-gray-700 md:translate-x-[80%] md:scale-85 lg:translate-x-[50%] lg:scale-100 xl:translate-x-[30%]">
            <OrderBanner />
          </div>

          {/* Revenue Chart */}
          <div className="absolute  right-10 z-10 mb-10 translate-x-[65%] scale-75 transform rounded-lg border border-gray-100 bg-white transition-transform duration-300 hover:translate-x-[20%] dark:border-gray-600 dark:bg-gray-700 md:translate-x-[80%] md:scale-85 lg:translate-x-[50%] lg:scale-100 xl:translate-x-[30%]">
            <RevChart />
          </div>

          {/* Total Revenue in Top-Left */}
          <div className="absolute left-10 top-0 z-10 -translate-x-[75%] scale-75 transform rounded-lg border border-gray-100 bg-white transition-transform duration-300 hover:-translate-x-[20%] dark:border-gray-600 dark:bg-gray-700 md:-translate-x-[80%] md:scale-85 lg:-translate-x-[50%] lg:scale-100 xl:-translate-x-[30%]">
            <TotalRev />
          </div>
          <div className="absolute bottom-0 left-10 z-10 -translate-x-[45%] scale-75  transform rounded-lg border border-gray-100 bg-white transition-transform duration-300 hover:-translate-x-[20%] dark:border-gray-600 dark:bg-gray-700 md:-translate-x-[80%] md:scale-85 lg:-translate-x-[50%] lg:scale-100 xl:-translate-x-[30%]">
            <OrderLayoutBanner />
          </div>

          <div className="grid w-full gap-4 text-white ">
            {/* Banner SVG */}
            {/* Content Section */}
            <div className="z-10 mx-auto mt-20 flex max-w-[64rem] flex-col items-center gap-4 text-center sm:mb-10 lg:mb-20 lg:mt-0">
              <p className="sm:text-md mt-10 max-w-[42rem] text-xs leading-normal sm:leading-8">
                Hơn 200+ doanh nghiệp tin tưởng
              </p>
              <h1 className="max-w-[13rem] text-4xl font-bold sm:max-w-[20rem] sm:text-5xl md:max-w-[56rem] md:text-6xl lg:text-7xl">
                Giải Pháp Tối Ưu
                <br />
                Vận Hành TikTok Shop
              </h1>
              <p className=" sm:text-md mt-6 max-w-[45rem] leading-normal sm:leading-8">
                Đồng hành cùng người bán và nhà sáng tạo nội dung với giải pháp bán hàng toàn diện,
                giúp doanh nghiệp bứt phá doanh thu trên TikTok Shop.
              </p>
              <div className="mt-6 flex cursor-pointer flex-row space-x-4">
                <Link href="https://tiktok.poptok.net">
                  <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black transition hover:bg-gray-200 dark:bg-black dark:text-poptok-600">
                    Trải nghiệm ngay
                    <ArrowRightIcon className="h-5 w-5" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section
          id="features"
          className="container space-y-6 rounded-lg bg-slate-50 bg-white py-8 dark:bg-zinc-900 md:py-12 lg:py-10 "
        >
          <div className="space-y-2 md:space-y-5">
            <h1 className="text-center text-4xl font-bold leading-10 tracking-tight text-gray-900 dark:text-white sm:text-5xl sm:leading-10 md:text-6xl">
              <span className="text-poptok-600">Tính Năng</span> Quản Lý <br></br> Bán Hàng{' '}
              <span className="text-poptok-600">Toàn Diện</span>
            </h1>
          </div>
          <BentoDemo />
        </section>
        <section
          id="pricing"
          className="container mt-6 space-y-2 rounded-lg bg-poptok-500 py-8 md:py-12 lg:py-10"
        >
          <PricingPage />
        </section>
        <div className="container mt-6 space-y-6 rounded-lg bg-slate-50 bg-white py-8 dark:bg-zinc-900 md:py-12 lg:py-10 ">
          <PostsPage posts={posts} />
        </div>
      </div>
    </>
  )
}

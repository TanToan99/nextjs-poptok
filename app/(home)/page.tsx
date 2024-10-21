import { BentoDemo } from "@/components/bento-features";
import { Icons } from "@/components/icons";
import BlurIn from "@/components/magicui/blur-in";
import { BorderBeam } from "@/components/magicui/border-beam";
import ShineBorder from "@/components/magicui/shine-border";
import PricingPage from "@/components/pricing";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "@/node_modules/next/link";
import React from "react";

function Home() {
  return (
    <>
      <section 
        className="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-10">
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">

          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center sm:mb-10 lg:mb-20 md:sm-20">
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
                Khám phá tính năng 👇🏻
              </a>

            </div>
          </div>
          <div className="relative rounded-xl mx-auto justify-center flex flex-col items-center lg:max-w-[1000px] overflow-hidden md:overflow-auto lg:overflow-auto">
            <img
              src="/darkoutput.png"
              alt="Hero Image"
              className="hidden lg:max-w-[1000px]  rounded-[inherit] border object-contain shadow-lg dark:block overflow-hidden md:overflow-auto lg:overflow-auto"
            />
            <img
              src="/darkoutput.png"
              alt="Hero Image"
              className="block lg:max-w-[1000px]  rounded-[inherit] border object-contain shadow-lg dark:hidden overflow-hidden md:overflow-auto lg:overflow-auto"
            />

            <BorderBeam size={250} />
          </div>
        </div>
      </section>

      {/* <Companies /> */}

      <section
        id="features"
        className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-10"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <h3 className="text-center text-lg font-semibold text-gray-500 pb-2">
            Features
          </h3>
        </div>
        <BentoDemo />
      </section>

      <section
        id="pricing"
        className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-10"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <h3 className="text-center text-lg font-semibold text-gray-500 pb-2">
            Pricing
          </h3>
        </div>
        <PricingPage />
      </section>
      {/* <section id="open-source" className="container py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
            Quản lý 
          </h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            Let&apos;s Try Now - {" "}
            <a
              href="/login"
             
              className="underline underline-offset-4"
            >
              Get Started 
            </a>
            .{" "}
          </p>
        </div>
      </section> */}
    </>
  );
}

export default Home;

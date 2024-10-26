"use client";

import Link from "next/link";

import ShinyButton from "@/components/magicui/shiny-button";

export default function PricingPage() {

  
  return (
    <section className="container flex flex-col gap-6 md:max-w-[64rem] md:py-2 ">
      <div className="grid w-full items-start gap-10 rounded-lg border p-10 md:grid-cols-[1fr_200px]">
        <div className="grid gap-6">
          <h3 className="text-xl font-bold sm:text-2xl">
            ALL IN ONE
          </h3>
          
      <div className="mx-auto flex w-full flex-col gap-4 md:max-w-[58rem]">
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-md sm:leading-7">
          Mở khoá tất cả tính năng cho shop của bạn
        </p>
      </div>
          <ul className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <li className="flex items-center">
              Đồng bộ thời gian thực
            </li>
            <li className="flex items-center">
              Fulfill tự động
            </li>

            <li className="flex items-center">
              Dashboard phân tích đánh giá
            </li>
            <li className="flex items-center">
              Quản lý Payouts
            </li>
            <li className="flex items-center">
              Chốt sổ doanh thu
            </li>
            <li className="flex items-center">
              Thông báo telegram
            </li>
            <li className="flex items-center">
              Hỗ trợ 24/7
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 text-center">
          <div>
            <h4 className="text-7xl font-bold">$2.99</h4>
            <p className="text-sm font-medium text-muted-foreground">
              Per Shop Monthly
            </p>
          </div>
          <Link href="https://tiktok.poptok.net">
            {/* Get Started */}
            <ShinyButton text="Get Started"/>
          </Link>
         
        </div>
      </div>
    </section>
  );
}

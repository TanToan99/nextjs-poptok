"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/more-icons";
import ShinyButton from "@/components/magicui/shiny-button";
import { useRouter } from "next/navigation";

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
              <Icons.check className="mr-2 h-4 w-4" /> Đồng bộ thời gian thực
            </li>
            <li className="flex items-center">
              <Icons.check className="mr-2 h-4 w-4" /> Fulfill tự động
            </li>

            <li className="flex items-center">
              <Icons.check className="mr-2 h-4 w-4" /> Dashboard phân tích đánh giá
            </li>
            <li className="flex items-center">
              <Icons.check className="mr-2 h-4 w-4" /> Quản lý Payouts
            </li>
            <li className="flex items-center">
              <Icons.check className="mr-2 h-4 w-4" />  Chốt sổ doanh thu
            </li>
            <li className="flex items-center">
              <Icons.check className="mr-2 h-4 w-4" /> Thông báo telegram
            </li>
            <li className="flex items-center">
              <Icons.check className="mr-2 h-4 w-4" /> Hỗ trợ 24/7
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

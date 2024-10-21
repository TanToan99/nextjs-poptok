"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"; // Ensure these components are defined
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { Icons } from "./icons"; // Ensure Icons is defined
import { Button } from "./ui/button"; // Ensure Button is defined

function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="lg:hidden block">
      <div className="flex items-center">
        <Link href="/" className="mr-2 flex items-center">
          <Icons.logo className="h-8 w-8" /> {/* Adjust logo size as needed */}
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger>
            Menu
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col space-y-2 mt-4">
              <MobileLink href="/" onOpenChange={setOpen}>
                Trang Chủ
              </MobileLink>
              <MobileLink href="/#features" onOpenChange={setOpen}>
                Tính năng
              </MobileLink>
              <MobileLink href="/#pricing" onOpenChange={setOpen}>
                Giá cả
              </MobileLink>
              <MobileLink href="/blogs" onOpenChange={setOpen}>
                Bài viết & Hướng Dẫn
              </MobileLink>
              <MobileLink href="/policy" onOpenChange={setOpen}>
                Chính sách
              </MobileLink>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}

interface MobileLinkProps {
  href: string;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

function MobileLink({
  href,
  onOpenChange,
  className,
  children,
}: MobileLinkProps) {
  const router = useRouter();
  return (
    <Link
      href={href}
      onClick={() => {
        router.push(href);
        onOpenChange?.(false);
      }}
      className={cn("block p-4 text-lg", className)}
    >
      {children}
    </Link>
  );
}

export default MobileNav;

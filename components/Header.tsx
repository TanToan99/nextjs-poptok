'use client'

import { useState, useEffect } from 'react'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Logo from '@/data/logo.png'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import Image from 'next/image'

const Header = () => {
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      // Kiểm tra nếu cuộn xuống và vị trí cuộn vượt quá 50px
      if (currentScrollY > 50 && currentScrollY > lastScrollY) {
        setIsScrolledDown(true)  // Ẩn header khi cuộn xuống
      } else if (currentScrollY <= 20) {
        setIsScrolledDown(false) // Hiển thị lại header khi cuộn lên
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true }) // Thêm passive: true để tránh block scrolling
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [lastScrollY])

  const headerClass = `py-2 rounded-full sticky top-0 z-50 flex items-center justify-between w-full transition-all duration-300 ${
    isScrolledDown ? 'scale-95 transform mt-4' : ' mt-4 bg-white dark:bg-slate-700 scale-100 container'
  }`

  const logoClass = `flex items-center px-3 py-1 rounded-full ${isScrolledDown ? 'bg-white dark:bg-black' : 'bg-gray-50 dark:bg-slate-800' }`

  return (
    <header className={headerClass}>
      <div aria-label={siteMetadata.headerTitle}>
        <div className={logoClass}>
          <div className="mr-1 flex items-center">
            <Image src={Logo} height={isScrolledDown ? 30 : 25} alt="Logo" />
          </div>
          {/* Ẩn tiêu đề khi cuộn xuống */}
          {typeof siteMetadata.headerTitle === 'string' ? (
            <div className="text-2xl sm:block hidden mb-1">
              {siteMetadata.headerTitle}
            </div>
          ) : null}
        </div>
      </div>
      {/* Ẩn navigation khi cuộn xuống */}
      {!isScrolledDown && (
        <div className="no-scrollbar py-1 px-3 hidden items-center space-x-4 overflow-x-auto sm:space-x-6 md:flex rounded-full bg-gray-50 dark:bg-slate-800">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background bg-transparent px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
              >
                {link.title}
              </Link>
            ))}
        </div>
      )}
      {/* Ẩn phần theme switch khi cuộn xuống */}
      <div className={`flex items-center space-x-4 leading-5 sm:space-x-6 p-2 rounded-full bg-gray-50 dark:bg-slate-800 transition-opacity duration-300 ${isScrolledDown ? 'opacity-0' : 'opacity-100'}`}>
        <ThemeSwitch />
      </div>
      <MobileNav />
    </header>
  )
}

export default Header

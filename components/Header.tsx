'use client'

import { useState, useEffect } from 'react'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Logo from '@/data/logo.png'
import Poptok from '@/data/poptok.png'
import Link from 'next/link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import Image from 'next/image'
import { POPTOK } from './social-icons/icons'
import { usePathname } from 'next/navigation'

const Header = () => {
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      // Kiểm tra nếu cuộn xuống và vị trí cuộn vượt quá 50px
      if (currentScrollY > 50 && currentScrollY > lastScrollY) {
        setIsScrolledDown(true) // Ẩn header khi cuộn xuống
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

  const headerClass = `fixed top-0 left-1/2 transform -translate-x-1/2 z-50 flex items-center justify-between w-full py-2 rounded-full transition-all duration-300 ${
    isScrolledDown
      ? 'mt-4 transform' // Applies margin and transforms when scrolled down
      : 'mt-4 bg-white dark:bg-zinc-900 scale-100 container' // Default styling when at the top
  }`

  const logoClass = `flex items-center px-2 py-1 md:px-4 md:py-2 rounded-full ${isScrolledDown ? 'bg-white dark:bg-zinc-900' : 'bg-gray-50 dark:bg-zinc-900'}`

  return (
    <header className={headerClass}>
      <div aria-label={siteMetadata.headerTitle}>
        <div className={logoClass}>
          <MobileNav />
          <div className="mr-1 hidden items-center md:flex">
            <Image src={Logo} height="23" alt="Logo" />
            <span>
              <POPTOK />
            </span>
          </div>
        </div>
      </div>
      {/* Ẩn navigation khi cuộn xuống */}
      {!isScrolledDown && (
        <div className="no-scrollbar hidden items-center space-x-4 overflow-x-auto rounded-full bg-gray-50 px-3 py-1 dark:bg-zinc-800 sm:space-x-6 md:flex">
          {headerNavLinks

            .filter((link) => link.href !== '/')
            .map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.title}
                  href={link.href}
                  className={`group relative inline-flex h-10 w-max items-center justify-center rounded-md bg-background bg-transparent px-4 py-2 text-sm transition-colors hover:text-poptok-600 active:text-poptok-600 disabled:pointer-events-none disabled:opacity-50  ${isActive ? 'text-poptok-600' : ''} `}
                >
                  {link.title}
                  <span
                    className={`absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 transform rounded-full transition-all group-hover:bg-poptok-600 ${isActive ? 'bg-poptok-600' : 'bg-transparent '}  `}
                  ></span>
                </Link>
              )
            })}
        </div>
      )}
      {/* Ẩn phần theme switch khi cuộn xuống */}
      <div
        className={`flex items-center space-x-4 rounded-full bg-gray-50 p-2 leading-5 transition-opacity duration-300 dark:bg-zinc-800`}
      >
        {<ThemeSwitch />}
      </div>
    </header>
  )
}

export default Header

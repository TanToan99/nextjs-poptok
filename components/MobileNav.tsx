'use client'

import { Dialog, Transition } from '@headlessui/react'
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock'
import { Fragment, useState, useEffect, useRef } from 'react'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'
import { usePathname } from 'next/navigation'

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)
  const navRef = useRef(null)
  const buttonRef = useRef(null) // Reference for the button
  const pathname = usePathname()

  const onToggleNav = () => {
    setNavShow((status) => {
      if (status) {
        enableBodyScroll(navRef.current)
      } else {
        // Prevent scrolling
        disableBodyScroll(navRef.current)
      }
      return !status
    })
  }

  useEffect(() => {
    return clearAllBodyScrollLocks
  }, [])

  return (
    <>
      <button ref={buttonRef} aria-label="Toggle Menu" onClick={onToggleNav} className="md:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="hover:text-primary-500 dark:hover:text-primary-400 h-7 h-7 text-gray-900 dark:text-gray-100"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M17.292 5.83337C17.292 6.17855 17.0122 6.45837 16.667 6.45837L3.33366 6.45837C2.98848 6.45837 2.70866 6.17855 2.70866 5.83337C2.70866 5.4882 2.98848 5.20837 3.33366 5.20837L16.667 5.20837C17.0122 5.20837 17.292 5.4882 17.292 5.83337Z"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M17.292 10C17.292 10.3452 17.0122 10.625 16.667 10.625L3.33366 10.625C2.98848 10.625 2.70866 10.3452 2.70866 10C2.70866 9.65482 2.98848 9.375 3.33366 9.375L16.667 9.375C17.0122 9.375 17.292 9.65482 17.292 10Z"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M17.292 14.1666C17.292 14.5118 17.0122 14.7916 16.667 14.7916L3.33366 14.7916C2.98848 14.7916 2.70866 14.5118 2.70866 14.1666C2.70866 13.8214 2.98848 13.5416 3.33366 13.5416L16.667 13.5416C17.0122 13.5416 17.292 13.8214 17.292 14.1666Z"
          />
        </svg>
      </button>

      <Transition appear show={navShow} as={Fragment} unmount={false}>
        <Dialog as="div" onClose={onToggleNav} unmount={false}>
          <Transition.Child
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
            unmount={false}
          >
            <div className="z-60 fixed inset-0 bg-black/25" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
            unmount={false}
          >
            <Dialog.Panel
              role="dialog"
              className="fixed left-1 top-20 z-1000 h-auto gap-4 rounded-2xl bg-white p-4 shadow-lg  transition ease-in-out dark:bg-zinc-700"
              ref={navRef}
            >
              <nav ref={navRef} className="mt-4 flex flex-col space-y-2">
                {headerNavLinks.map((link) => {
                  const isActive = pathname === link.href
                  return (
                    <Link
                      key={link.title}
                      href={link.href}
                      className={`text-md hover:dark-text-gray-600 block rounded-full px-5 py-3 hover:bg-poptok-700 hover:text-white ${isActive ? 'bg-poptok-700 text-white' : ''}`}
                      onClick={onToggleNav}
                    >
                      {link.title}
                    </Link>
                  )
                })}
              </nav>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileNav

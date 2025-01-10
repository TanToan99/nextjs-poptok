'use client'

import { Fragment, useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Menu, RadioGroup, Transition } from '@headlessui/react'

const Sun = () => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="group:hover:text-poptok-100 h-4 w-4"
  >
    <path
      d="M12.4155 19C16.0054 19 18.9155 16.0899 18.9155 12.5C18.9155 8.91015 16.0054 6 12.4155 6C8.82568 6 5.91553 8.91015 5.91553 12.5C5.91553 16.0899 8.82568 19 12.4155 19Z"
      fill="#1E5EFF"
      stroke="#1E5EFF"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M19.4255 5.49L19.5555 5.36L19.4255 5.49ZM5.27553 19.64L5.40553 19.51L5.27553 19.64ZM12.4155 2.58V2.5V2.58ZM12.4155 22.5V22.42V22.5ZM2.49553 12.5H2.41553H2.49553ZM22.4155 12.5H22.3355H22.4155ZM5.40553 5.49L5.27553 5.36L5.40553 5.49ZM19.5555 19.64L19.4255 19.51L19.5555 19.64Z"
      fill="#1E5EFF"
    />
    <path
      d="M19.5555 19.64L19.4255 19.51M19.4255 5.49L19.5555 5.36L19.4255 5.49ZM5.27553 19.64L5.40553 19.51L5.27553 19.64ZM12.4155 2.58V2.5V2.58ZM12.4155 22.5V22.42V22.5ZM2.49553 12.5H2.41553H2.49553ZM22.4155 12.5H22.3355H22.4155ZM5.40553 5.49L5.27553 5.36L5.40553 5.49Z"
      stroke="#1E5EFF"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
)
const Moon = () => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="group:hover:text-poptok-100 h-4 w-4"
  >
    <path
      d="M2.44513 12.92C2.80513 18.07 7.17513 22.26 12.4051 22.49C16.0951 22.65 19.3951 20.93 21.3751 18.22C22.1951 17.11 21.7551 16.37 20.3851 16.62C19.7151 16.74 19.0251 16.79 18.3051 16.76C13.4151 16.56 9.41513 12.47 9.39513 7.63996C9.38513 6.33996 9.65513 5.10996 10.1451 3.98996C10.6851 2.74996 10.0351 2.15996 8.78513 2.68996C4.82513 4.35996 2.11513 8.34996 2.44513 12.92Z"
      fill="#1E5EFF"
    />
  </svg>
)
const Monitor = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="group:hover:text-poptok-100 h-4 w-4"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M2.59586 2.59586C2.24743 2.94428 2 3.65843 2 5.44V11.78C2 13.5621 2.24762 14.2753 2.59519 14.6222C2.94247 14.9689 3.65547 15.215 5.43718 15.21L5.44 15.21L16.56 15.21C18.3435 15.21 19.0569 14.9645 19.4048 14.6172C19.7522 14.2705 20 13.5575 20 11.77V5.44C20 3.65833 19.7525 2.94481 19.4036 2.59652C19.0539 2.24755 18.337 2 16.55 2H5.44C3.65843 2 2.94428 2.24743 2.59586 2.59586ZM1.18164 1.18164C2.16572 0.197565 3.67157 0 5.44 0H16.55C18.3229 0 19.8311 0.19745 20.8164 1.18098C21.8025 2.16519 22 3.67167 22 5.44V11.77C22 13.5425 21.8028 15.0495 20.8177 16.0328C19.8331 17.0155 18.3265 17.21 16.56 17.21H5.44145C3.67376 17.2149 2.16728 17.0209 1.18231 16.0378C0.197381 15.0547 0 13.5479 0 11.78V5.44C0 3.67157 0.197565 2.16572 1.18164 1.18164Z"
      fill="#1E5EFF"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M11 15.22C11.5523 15.22 12 15.6677 12 16.22V21C12 21.5523 11.5523 22 11 22C10.4477 22 10 21.5523 10 21V16.22C10 15.6677 10.4477 15.22 11 15.22Z"
      fill="#1E5EFF"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M0 12C0 11.4477 0.447715 11 1 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H1C0.447715 13 0 12.5523 0 12Z"
      fill="#1E5EFF"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M5.5 21C5.5 20.4477 5.94772 20 6.5 20H15.5C16.0523 20 16.5 20.4477 16.5 21C16.5 21.5523 16.0523 22 15.5 22H6.5C5.94772 22 5.5 21.5523 5.5 21Z"
      fill="#1E5EFF"
    />
  </svg>
)
const Blank = () => <svg className="h-6 w-6" />

const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  // When mounted on client, now we can show the UI
  useEffect(() => setMounted(true), [])

  return (
    <div className="flex items-center">
      <Menu as="div" className="relative inline-block text-left">
        <div className="dark:hover:text-primary-400 flex items-center justify-center hover:text-poptok-300">
          <Menu.Button aria-label="Theme switcher">
            {mounted ? resolvedTheme === 'dark' ? <Moon /> : <Sun /> : <Blank />}
          </Menu.Button>
        </div>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="z-100 absolute right-0 mt-2 w-32 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-zinc-800">
            <RadioGroup value={theme} onChange={setTheme}>
              <div className="p-1">
                <RadioGroup.Option value="light">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        className={`${
                          active ? 'bg-primary-600 hover:text-poptok-600' : ''
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                      >
                        <div className="mr-2">
                          <Sun />
                        </div>
                        Light
                      </button>
                    )}
                  </Menu.Item>
                </RadioGroup.Option>
                <RadioGroup.Option value="dark">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        className={`${
                          active ? 'bg-primary-600 hover:text-poptok-600' : ''
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                      >
                        <div className="mr-2">
                          <Moon />
                        </div>
                        Dark
                      </button>
                    )}
                  </Menu.Item>
                </RadioGroup.Option>
                <RadioGroup.Option value="system">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        className={`${
                          active ? 'bg-primary-600 hover:text-poptok-600' : ''
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                      >
                        <div className="mr-2">
                          <Monitor />
                        </div>
                        System
                      </button>
                    )}
                  </Menu.Item>
                </RadioGroup.Option>
              </div>
            </RadioGroup>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  )
}

export default ThemeSwitch

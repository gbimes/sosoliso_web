'use client';

import { Fragment, useState, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  ShoppingCartIcon,
  WalletIcon,
  UserGroupIcon,
  ChatBubbleLeftRightIcon,
  UserIcon,
  ArchiveBoxIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import Image from 'next/image';
import {
  PencilSquareIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { useAvatarUrl } from '@/contexts/AvatarUrlContext';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Products', href: '/dashboard/shop', icon: ArchiveBoxIcon },
  { name: 'Orders', href: '/dashboard/orders', icon: ShoppingCartIcon },
  { name: 'Wallet', href: '/dashboard/wallet', icon: WalletIcon },
  { name: 'Community', href: '/dashboard/community', icon: UserGroupIcon },
  { name: 'Support', href: '/dashboard/support', icon: ChatBubbleLeftRightIcon },
  { name: 'Profile', href: '/dashboard/profile', icon: UserIcon },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  const { latestAvatarUrl, fetchedAvatarUrl, setFetchedAvatarUrl } = useAvatarUrl();
  const displayAvatarUrl = latestAvatarUrl ?? fetchedAvatarUrl ?? session?.user?.avatarUrl ?? null;

  useEffect(() => {
    if (!session?.accessToken) return;
    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.user?.avatarUrl != null) setFetchedAvatarUrl(data.user.avatarUrl);
      })
      .catch(() => {});
  }, [session?.accessToken, setFetchedAvatarUrl]);

  return (
    <div className="bg-gray-50">
      <Transition.Root show={sidebarOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={setSidebarOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-900/80" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4">
                  <div className="flex h-16 shrink-0 items-center">
                    <Link href="/dashboard">
                      <img
                        src="/s-logo.png"
                        alt="Sosoliso Logo"
                        width={60}
                        height={60}
                        className="transition-transform duration-300 hover:scale-110 hover:rotate-3 rounded-lg shadow-lg border-2 border-white opacity-85 cursor-pointer"
                        style={{
                          filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3)) drop-shadow(0 0 10px #94c120)',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                          backdropFilter: 'blur(8px)',
                          background: 'rgba(255,255,255,0.2)'
                        }}
                      />
                    </Link>
                  </div>
                  <nav className="flex flex-1 flex-col">
                    <ul role="list" className="flex flex-1 flex-col gap-y-7">
                      <li>
                        <ul role="list" className="-mx-2 space-y-1">
                          {navigation.map((item) => (
                            <li key={item.name}>
                              <Link
                                href={item.href}
                                className={`
                                  group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold
                                  ${
                                    pathname === item.href
                                      ? 'bg-gray-50 text-[#94c120]'
                                      : 'text-gray-700 hover:text-[#94c120] hover:bg-gray-50'
                                  }
                                `}
                              >
                                <item.icon
                                  className={`h-6 w-6 shrink-0 ${
                                    pathname === item.href ? 'text-[#94c120]' : 'text-gray-400 group-hover:text-[#94c120]'
                                  }`}
                                  aria-hidden="true"
                                />
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Static sidebar for desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4">
          <div className="flex h-16 shrink-0 items-center">
            <Link href="/dashboard">
              <img
                src="/s-logo.png"
                alt="Sosoliso Logo"
                width={60}
                height={60}
                className="transition-transform duration-300 hover:scale-110 hover:rotate-3 rounded-lg shadow-lg border-2 border-white opacity-85 cursor-pointer"
                style={{
                  filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3)) drop-shadow(0 0 10px #94c120)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  backdropFilter: 'blur(8px)',
                  background: 'rgba(255,255,255,0.2)'
                }}
              />
            </Link>
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={`
                          group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold
                          ${
                            pathname === item.href
                              ? 'bg-gray-50 text-[#94c120]'
                              : 'text-gray-700 hover:text-[#94c120] hover:bg-gray-50'
                          }
                        `}
                      >
                        <item.icon
                          className={`h-6 w-6 shrink-0 ${
                            pathname === item.href ? 'text-[#94c120]' : 'text-gray-400 group-hover:text-[#94c120]'
                          }`}
                          aria-hidden="true"
                        />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="lg:pl-72">
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Separator */}
          <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true" />

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1" />
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              {/* Profile dropdown (hover) */}
              <div
                className="relative group"
                onMouseEnter={() => setProfileDropdownOpen(true)}
                onMouseLeave={() => setProfileDropdownOpen(false)}
              >
                <button
                  type="button"
                  className="-m-1.5 flex items-center p-1.5 rounded-full focus:outline-none focus:ring-2 focus:ring-[#94c120] focus:ring-offset-2"
                  id="user-menu-button"
                  aria-expanded={profileDropdownOpen}
                  aria-haspopup="true"
                >
                  <span className="sr-only">Open user menu</span>
                  {displayAvatarUrl ? (
                    <Image
                      className="h-8 w-8 rounded-full bg-gray-50 object-cover"
                      src={displayAvatarUrl}
                      alt="User avatar"
                      width={32}
                      height={32}
                      style={{ objectFit: 'cover' }}
                      unoptimized
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center ring-1 ring-gray-200">
                      <UserIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </div>
                  )}
                </button>
                <div
                  className={`absolute right-0 top-full mt-1 w-48 rounded-lg bg-white py-1 shadow-lg ring-1 ring-black/5 transition-all duration-150 ${
                    profileDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                  }`}
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="user-menu-button"
                >
                  <Link
                    href="/dashboard/profile"
                    className="flex items-center gap-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#94c120]"
                    role="menuitem"
                  >
                    <PencilSquareIcon className="h-4 w-4" aria-hidden="true" />
                    Edit profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="flex w-full items-center gap-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600"
                    role="menuitem"
                  >
                    <ArrowRightOnRectangleIcon className="h-4 w-4" aria-hidden="true" />
                    Log out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <main className="py-10 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
} 
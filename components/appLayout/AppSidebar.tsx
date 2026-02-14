"use client";

import React, { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User as UserIcon,
  Settings,
  UserRoundX,
  Newspaper,
  CalendarCheck,
  UserPen,
  Tv,
  History,
  Bookmark,
  FileText,
  Flag,
  LifeBuoy,
  ChevronDown,
  User2,
  PlugZap,
  Sparkles,
  House,
} from "lucide-react";

// Demo data
const demoUser = {
  Firstname: "John",
  LastName: "Doe",
  email: "john.doe@example.com",
  isPremium: true,
};

const demoPeople = [
  { id: 1, name: "Alex Johnson", role: "Content Creator" },
  { id: 2, name: "Sarah Williams", role: "Journalist" },
  { id: 3, name: "Michael Chen", role: "Editor" },
  { id: 4, name: "Emma Davis", role: "Photographer" },
];

// Placeholder image (you can replace with actual image import)
const placeholderImage = "/images/people-placeholder.jpg";

interface SidebarProps {
  isLoggedIn?: boolean;
}

function Sidebar({ isLoggedIn = false }: SidebarProps) {
  const pathname = usePathname();

  const iconColors = {
    primary: "text-gray-600 dark:text-gray-300",
    accent: "text-blue-600 dark:text-blue-400",
    success: "text-emerald-600 dark:text-emerald-400",
    warning: "text-amber-600 dark:text-amber-400",
    danger: "text-rose-600 dark:text-rose-400",
    info: "text-cyan-600 dark:text-cyan-400",
    purple: "text-violet-600 dark:text-violet-400",
  };

  const mainPages = [
    {
      icon: <House size={18} className={iconColors.danger} />,
      path: "/",
      name: "Home",
    },
    {
      icon: <Tv size={18} className={iconColors.accent} />,
      path: "/video",
      name: "Videos",
    },
    {
      icon: <Newspaper size={18} className={iconColors.info} />,
      path: "/articles",
      name: "Articles",
    },
    {
      icon: <UserPen size={18} className={iconColors.purple} />,
      path: "/opinion",
      name: "Opinion",
    },
  ];

  const yourPages = isLoggedIn
    ? [
        {
          icon: <FileText size={18} className={iconColors.info} />,
          path: "/my-content",
          name: "My Content",
        },
        {
          icon: <Bookmark size={18} className={iconColors.warning} />,
          path: "/saved",
          name: "Saved",
        },
        {
          icon: <PlugZap size={18} className={iconColors.success} />,
          path: "/actions",
          name: "Actions",
        },
        {
          icon: <History size={18} className={iconColors.primary} />,
          path: "/history",
          name: "History",
        },
      ]
    : [];

  const isActive = (path: string) => {
    return (
      pathname === path ||
      (path === "/video" && pathname?.startsWith("/watch")) ||
      (path === "/articles" && pathname?.startsWith("/article")) ||
      (path === "/" && pathname && /^\/\d+$/.test(pathname))
    );
  };

  // Demo logout handler
  const handleLogout = () => {
    console.log("Logout clicked");
    // In a real app, you would dispatch logout action here
    alert("Logged out successfully!");
  };

  return (
    <div className=" h-screen font-medium overflow-hidden text-nowrap bg-white text-gray-700 dark:text-gray-200 dark:bg-gray-900 flex flex-col border-r sm:border-none border-gray-900">
      <div className="text-center py-3.5 lg:py-4">
        <Link href="/" className="flex items-center justify-center gap-2">
          <Sparkles size={24} className="text-blue-600 dark:text-blue-400" />
          <span className="text-2xl font-bold bg-linear-to-r from-blue-600 to-violet-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent">
            Typeora
          </span>
        </Link>
      </div>

      <div className="flex flex-col h-full pb-16 border-r dark:border-opacity-70 border-gray-200 dark:border-gray-900">
        <div className="px-3 py-3">
          {isLoggedIn ? (
            <Link
              href="/profile"
              className="bg-linear-to-r border border-gray-300 from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-700 cursor-pointer flex items-center gap-3 rounded-lg py-2 px-3 transition-all hover:shadow-sm"
            >
              <div className="w-10 h-10 rounded-full bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold border-2 border-white dark:border-gray-700 shadow-sm">
                {demoUser.Firstname[0]}
                {demoUser.LastName[0]}
              </div>
              <div>
                <h3 className="text-md font-semibold text-gray-800 dark:text-white">
                  {`${demoUser.Firstname} ${demoUser.LastName}`}
                </h3>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                  Premium Member
                </p>
              </div>
            </Link>
          ) : (
            <div className="bg-gray-50 dark:bg-gray-800 flex items-center justify-center gap-3 rounded-lg py-2 px-3 border border-gray-200 dark:border-gray-700">
              <div className="bg-white dark:bg-gray-700 rounded-full p-2 border border-gray-200 dark:border-gray-600">
                <UserIcon
                  className="text-gray-500 dark:text-gray-400"
                  size={18}
                />
              </div>
              <div>
                <h3 className="text-md font-semibold text-gray-700 dark:text-gray-300">
                  <Link
                    href="/login"
                    className="hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    Sign In
                  </Link>
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Access your account
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 hidel_slide_roler overflow-y-auto">
          <div className="py-2 flex flex-col">
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Discover
            </div>
            {mainPages.map((item, index) => (
              <div
                key={`main-${index}`}
                className={`mx-2 my-1 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? "bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-inner"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                <Link
                  href={item.path}
                  className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
                >
                  <span
                    className={`${
                      isActive(item.path) ? "opacity-100" : "opacity-80"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className={isActive(item.path) ? "font-semibold" : ""}>
                    {item.name}
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {isLoggedIn && (
            <>
              <div className="py-2 flex flex-col border-t border-gray-100 dark:border-gray-800">
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Your Space
                </div>
                {yourPages.map((item, index) => (
                  <div
                    key={`user-${index}`}
                    className={`mx-2 my-1 rounded-lg transition-colors ${
                      isActive(item.path)
                        ? "bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-inner"
                        : "hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Link
                      href={item.path}
                      className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
                    >
                      <span
                        className={`${
                          isActive(item.path) ? "opacity-100" : "opacity-80"
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span
                        className={isActive(item.path) ? "font-semibold" : ""}
                      >
                        {item.name}
                      </span>
                    </Link>
                  </div>
                ))}
              </div>

              <div className="py-2 flex flex-col border-t border-gray-100 dark:border-gray-800">
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Following
                </div>
                {demoPeople.map((person) => (
                  <div
                    key={`person-${person.id}`}
                    className="mx-2 my-1 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <Link
                      href={`/visited/${person.id}`}
                      className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
                    >
                      <div className="w-6 h-6 rounded-full bg-linear-to-r from-green-500 to-blue-500 flex items-center justify-center text-white text-xs font-medium border border-gray-200 dark:border-gray-700">
                        {person.name[0]}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-gray-800 dark:text-gray-200">
                          {person.name}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {person.role}
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
                <div className="mx-2 my-1 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <Link
                    href="/following"
                    className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer text-gray-600 dark:text-gray-300"
                  >
                    <ChevronDown size={18} className="opacity-70" />
                    <span>View all</span>
                  </Link>
                </div>
              </div>
            </>
          )}

          <div className="py-2 flex flex-col border-t border-gray-100 dark:border-gray-800">
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Account
            </div>
            <div
              className={`mx-2 my-1 rounded-lg transition-colors ${
                isActive("/setting")
                  ? "bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-inner"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <Link
                href="/setting"
                className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
              >
                <Settings size={18} className="opacity-80" />
                <span>Settings</span>
              </Link>
            </div>
            <div
              className={`mx-2 my-1 rounded-lg transition-colors ${
                isActive("/about")
                  ? "bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-inner"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <Link
                href="/about"
                className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
              >
                <Flag
                  size={18}
                  className="text-rose-600 dark:text-rose-400 opacity-80"
                />
                <span>About</span>
              </Link>
            </div>
            <div
              className={`mx-2 my-1 rounded-lg transition-colors ${
                isActive("/support")
                  ? "bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-inner"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <Link
                href="/support"
                className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
              >
                <LifeBuoy
                  size={18}
                  className="text-emerald-600 dark:text-emerald-400 opacity-80"
                />
                <span>Help Center</span>
              </Link>
            </div>
            <div
              className={`mx-2 my-1 rounded-lg transition-colors ${
                isActive("/report")
                  ? "bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-inner"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <Link
                href="/report"
                className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
              >
                <Flag
                  size={18}
                  className="text-amber-600 dark:text-amber-400 opacity-80"
                />
                <span>Report Issue</span>
              </Link>
            </div>
            <div className="mx-2 my-1 rounded-lg transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer w-full text-left"
                >
                  <UserRoundX
                    size={18}
                    className="text-rose-600 dark:text-rose-400 opacity-80"
                  />
                  <span>Log Out</span>
                </button>
              ) : (
                <Link
                  href="/login"
                  className="py-2.5 px-3 flex items-center gap-3 text-sm cursor-pointer"
                >
                  <User2
                    size={18}
                    className="text-blue-600 dark:text-blue-400 opacity-80"
                  />
                  <span>Sign In</span>
                </Link>
              )}
            </div>
          </div>

          <div className="px-4 py-4 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800">
            <div>
              © 2025 Typeora International
              <br />
              All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(Sidebar);

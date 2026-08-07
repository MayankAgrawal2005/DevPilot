"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Mic,
  Bot,
  User,
  Settings,
  LogOut,
  Code2,
} from "lucide-react";

const navigationItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Resume Analysis",
    href: "/resume-analysis",
    icon: FileText,
  },
  {
    title: "Resume vs Job Description",
    href: "/job-match",
    icon: Briefcase,
  },
  {
    title: "AI Mock Interview",
    href: "/mock-interview",
    icon: Mic,
  },
  {
    title: "Career Mentor AI",
    href: "/career-mentor",
    icon: Bot,
  },
];

const accountItems = [
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
  <aside
    className="
      hidden
      md:flex
      h-screen
      w-72
      flex-col
      border-r
      border-slate-200
      bg-white
      dark:border-zinc-800
      dark:bg-zinc-950
    "
  >
    {/* Logo */}

    <div className="border-b border-slate-200 p-6 dark:border-zinc-800">
      <Link
        href="/dashboard"
        className="flex items-center gap-3"
      >
        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            shadow-lg
          "
        >
          <Code2 className="h-6 w-6 text-white" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            DevPilot
          </h2>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            AI Career Platform
          </p>
        </div>
      </Link>
    </div>

    {/* Main Navigation */}

    <nav className="flex-1 space-y-2 p-4">
      {navigationItems.map((item) => {
        const Icon = item.icon;

        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex
              items-center
              gap-3
              rounded-xl
              px-4
              py-3
              text-sm
              font-medium
              transition-all
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-zinc-900 dark:hover:text-white"
              }
            `}
          >
            <Icon className="h-5 w-5" />

            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>

    {/* Account Section */}

    <div className="border-t border-slate-200 p-4 dark:border-zinc-800">
      <div className="space-y-2">
        {accountItems.map((item) => {
          const Icon = item.icon;

          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex
                items-center
                gap-3
                rounded-xl
                px-4
                py-3
                text-sm
                font-medium
                transition-all
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-zinc-900 dark:hover:text-white"
                }
              `}
            >
              <Icon className="h-5 w-5" />

              <span>{item.title}</span>
            </Link>
          );
        })}
      </div>
    </div>

    {/* Logout */}

<div className="border-t border-slate-200 p-4 dark:border-zinc-800">
  <button
    className="
      flex
      w-full
      items-center
      gap-3
      rounded-xl
      px-4
      py-3
      text-sm
      font-medium
      text-red-600
      transition-all
      hover:bg-red-50
      dark:hover:bg-red-950/40
    "
  >
    <LogOut className="h-5 w-5" />

    <span>Logout</span>
  </button>
</div>



  </aside>
);
};

export default Sidebar;
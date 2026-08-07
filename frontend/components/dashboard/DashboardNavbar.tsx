"use client";

import {
  Bell,
  Menu,
  Search,
} from "lucide-react";

import ThemeToggle from "@/components/layout/ThemeToggle";

const DashboardNavbar = () => {
  return (
    <header
      className="
        sticky
        top-0
        z-40
        flex
        h-16
        items-center
        justify-between
        border-b
        border-slate-200
        bg-white
        px-4
        dark:border-zinc-800
        dark:bg-zinc-950
        sm:px-6
      "
    >
      {/* Left Side */}

      <div className="flex items-center gap-4">

        {/* Mobile Menu */}

        <button
          className="
            rounded-lg
            p-2
            transition
            hover:bg-slate-100
            dark:hover:bg-zinc-900
            md:hidden
          "
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1
            className="
              text-lg
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            Dashboard
          </h1>

          <p
            className="
              hidden
              text-sm
              text-slate-500
              sm:block
              dark:text-slate-400
            "
          >
            Welcome back 
          </p>
        </div>

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-3">

        <button
          className="
            rounded-lg
            p-2
            transition
            hover:bg-slate-100
            dark:hover:bg-zinc-900
          "
        >
          <Bell className="h-5 w-5" />
        </button>

        <ThemeToggle />

        {/* Avatar */}

        <button
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            font-semibold
            text-white
          "
        >
          A
        </button>

      </div>
    </header>
  );
};

export default DashboardNavbar;
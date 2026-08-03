"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Code2 } from "lucide-react";

import ThemeToggle from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/button";

const AuthNavbar = () => {
  const pathname = usePathname();

  const isLoginPage = pathname === "/login";
  const isSignupPage = pathname === "/signup";

  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b
        border-slate-200/80
        bg-white/80
        backdrop-blur-xl
        dark:border-zinc-800
        dark:bg-zinc-950/80
      "
    >
      <div
        className="
          mx-auto
          flex
          h-16
          max-w-7xl
          items-center
          justify-between
          px-4
          sm:px-6
          lg:px-8
        "
      >
        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">
          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              shadow-lg
            "
          >
            <Code2 className="h-5 w-5 text-white" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              DevPilot
            </h2>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              AI Resume Platform
            </p>
          </div>
        </Link>

        {/* Right Side */}

        <div className="flex items-center gap-3">
          {/* Home */}

          <Button
            
            variant="ghost"
            className="hidden sm:flex"
          >
            <Link href="/">Home</Link>
          </Button>

          {/* Theme Toggle */}

          <ThemeToggle />

          {/* Login Button */}

          {isSignupPage && (
            <Button >
              <Link href="/login">Login</Link>
            </Button>
          )}

          {/* Signup Button */}

          {isLoginPage && (
            <Button >
              <Link href="/signup">Sign Up</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default AuthNavbar;
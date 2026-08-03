"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Code2 } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className="
fixed
left-0
right-0
top-0
z-50
border-b
border-slate-200/70
bg-white/80
backdrop-blur-xl
shadow-sm
transition-all
duration-300
dark:border-zinc-800
dark:bg-zinc-950/80
"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
              <Code2 className="h-6 w-6 text-white" />
            </div>

            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                DevPilot
              </span>

              <span className="text-xs text-slate-500 dark:text-slate-400">
                AI Resume Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-8 lg:flex">
            <a
              href="#features"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
            >
              How It Works
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
            >
              Contact
            </a>
          </nav>

          {/* Right Side */}

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}

            {mounted && (
              <button
                onClick={() =>
                  setTheme(theme === "dark" ? "light" : "dark")
                }
                className="rounded-xl border border-slate-200 p-2 transition hover:bg-slate-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
            )}

            {/* Desktop Buttons */}

            <div className="hidden items-center gap-3 lg:flex">
              <Link href="/login">
                <Button variant="ghost">
                  Login
                </Button>
              </Link>

              <Link href="/signup">
                <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md transition hover:scale-105">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile Button */}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-xl p-2 transition hover:bg-slate-100 dark:hover:bg-zinc-800 lg:hidden"
              aria-label="Toggle Navigation"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

                <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="
                lg:hidden
                border-t
                border-slate-200
                bg-white/95
                backdrop-blur-xl
                dark:border-zinc-800
                dark:bg-zinc-950/95
              "
            >
              <nav className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">

                <a
                  href="#features"
                  onClick={() => setIsOpen(false)}
                  className="
                    text-base
                    font-medium
                    text-slate-700
                    transition
                    hover:text-blue-600
                    dark:text-slate-200
                  "
                >
                  Features
                </a>

                <a
                  href="#how-it-works"
                  onClick={() => setIsOpen(false)}
                  className="
                    text-base
                    font-medium
                    text-slate-700
                    transition
                    hover:text-blue-600
                    dark:text-slate-200
                  "
                >
                  How It Works
                </a>

                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="
                    text-base
                    font-medium
                    text-slate-700
                    transition
                    hover:text-blue-600
                    dark:text-slate-200
                  "
                >
                  Contact
                </a>

                <div className="mt-4 flex flex-col gap-3">

                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                  >
                    <Button
                      variant="outline"
                      className="h-11 w-full rounded-xl"
                    >
                      Login
                    </Button>
                  </Link>

                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                  >
                    <Button
                      className="
                        h-11
                        w-full
                        rounded-xl
                        bg-gradient-to-r
                        from-blue-600
                        to-indigo-600
                      "
                    >
                      Get Started
                    </Button>
                  </Link>

                </div>

              </nav>
            </motion.div>
          )}
        </AnimatePresence>

      </header>
    </>
  );
};

export default Navbar;
"use client";
import Link from "next/link";
import {
  ArrowUp,
  Code2,

  Mail,
} from "lucide-react";

const LinkedinIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-1.3.38-2.5 1.95-2.5 1.54 0 1.57 1.44 1.57 2.57v4.86h2.82M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z" />
  </svg>
);


const GithubIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);


const Footer = () => {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top Section */}

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}

          <div>
            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  DevPilot
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  AI Resume Platform
                </p>
              </div>
            </Link>

            <p className="mt-6 leading-7 text-slate-600 dark:text-slate-300">
              Build better resumes with AI-powered analysis,
              ATS optimization, and intelligent job matching.
            </p>
          </div>

          {/* Product */}

          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
              Product
            </h4>

            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href="#features"
                  className="text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
                >
                  Features
                </a>
              </li>

              <li>
                <a
                  href="#how-it-works"
                  className="text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
                >
                  How It Works
                </a>
              </li>

              <li>
                <Link
                  href="/signup"
                  className="text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}

          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
              Company
            </h4>

            <ul className="mt-6 space-y-4">
              <li>
                <Link
                  href="/about"
                  className="text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
              Connect
            </h4>

            <div className="mt-6 flex gap-4">
             <a
    href="#"
    className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
    aria-label="GitHub"
  >
    <GithubIcon className="h-5 w-5" />
  </a>

             <a
  href="#"
  className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
  aria-label="LinkedIn"
>
  <LinkedinIcon className="h-5 w-5" />
</a>


              <a
                href="mailto:contact@devpilot.com"
                className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-8 dark:border-zinc-800 md:flex-row">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} DevPilot. All rights reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm transition hover:bg-slate-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            Back to Top

            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
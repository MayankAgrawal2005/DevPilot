"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Brain,
  ShieldCheck,
  Target,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      className="
      relative
      overflow-hidden
      bg-gradient-to-b
      from-white
      via-blue-50/40
      to-white
      dark:from-zinc-950
      dark:via-zinc-900
      dark:to-zinc-950
    "
    >
      {/* Background Blur */}

      <div
        className="
        absolute
        left-1/2
        top-24
        h-[450px]
        w-[450px]
        -translate-x-1/2
        rounded-full
        bg-blue-500/10
        blur-[120px]
      "
      />

      <div
        className="
        relative
        mx-auto
        flex
        min-h-screen
        max-w-7xl
        flex-col
        items-center
        justify-center
        gap-16
        px-4
        pt-28
        pb-20
        sm:px-6
        lg:flex-row
        lg:px-8
      "
      >

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .6 }}
          className="flex-1"
        >

          {/* Badge */}

          {/* <div
            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-blue-200
            bg-blue-50
            px-4
            py-2
            text-sm
            font-medium
            text-blue-700
            dark:border-blue-900
            dark:bg-blue-950/40
            dark:text-blue-300
          "
          >
            <Sparkles className="h-4 w-4" />

            AI Powered Resume Platform
          </div> */}

          {/* Heading */}

          <h1
            className="
            mt-8
            text-5xl
            font-extrabold
            leading-tight
            tracking-tight
            text-slate-900
            dark:text-white
            sm:text-6xl
            lg:text-7xl
          "
          >
            Build a Resume

            <br />

            <span className="text-blue-600">
              That Gets Interviews.
            </span>

          </h1>

          {/* Description */}

          <p
            className="
            mt-8
            max-w-xl
            text-lg
            leading-8
            text-slate-600
            dark:text-slate-300
          "
          >
            Analyze your resume using AI,
            improve ATS compatibility,
            compare against job descriptions,
            and receive personalized suggestions instantly.
          </p>

          {/* Buttons */}

          <div
            className="
            mt-10
            flex
            flex-col
            gap-4
            sm:flex-row
          "
          >

            <Link href="/signup">

              <Button
                size="lg"
                className="
                h-12
                rounded-xl
                px-8
                text-base
              "
              >
                Get Started

                <ArrowRight className="ml-2 h-4 w-4" />

              </Button>

            </Link>

            <Button
              size="lg"
              variant="outline"
              className="
              h-12
              rounded-xl
              px-8
              text-base
            "
            >
              View Demo
            </Button>

          </div>

          {/* Badges */}

          <div
            className="
            mt-10
            flex
            flex-wrap
            gap-6
            text-sm
            text-slate-600
            dark:text-slate-300
          "
          >

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-green-600" />
              ATS Friendly
            </div>

            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-600" />
              AI Analysis
            </div>

            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-600" />
              Job Match
            </div>

          </div>

        </motion.div>

                {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex w-full flex-1 justify-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              w-full
              max-w-lg
              rounded-3xl
              border
              border-slate-200
              bg-white/90
              p-8
              shadow-2xl
              backdrop-blur-xl
              dark:border-zinc-800
              dark:bg-zinc-900/90
            "
          >
            {/* Header */}

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Resume Analysis
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  resume.pdf
                </p>
              </div>

              <div className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-300">
                Complete
              </div>
            </div>

            {/* Resume Score */}

            <div className="mt-8">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  Resume Score
                </span>

                <span className="font-bold text-blue-600">
                  92%
                </span>
              </div>

              <div className="h-3 rounded-full bg-slate-200 dark:bg-zinc-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "92%" }}
                  transition={{ duration: 1.2 }}
                  className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                />
              </div>
            </div>

            {/* ATS Score */}

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  ATS Compatibility
                </span>

                <span className="font-bold text-green-600">
                  89%
                </span>
              </div>

              <div className="h-3 rounded-full bg-slate-200 dark:bg-zinc-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "89%" }}
                  transition={{ duration: 1.4 }}
                  className="h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                />
              </div>
            </div>

            {/* Missing Skills */}

            <div className="mt-8">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Missing Skills
              </h4>

              <div className="mt-4 flex flex-wrap gap-3">
                {["Docker", "Redis", "AWS"].map((skill) => (
                  <span
                    key={skill}
                    className="
                      rounded-full
                      bg-red-100
                      px-3
                      py-1
                      text-sm
                      font-medium
                      text-red-700
                      dark:bg-red-900/40
                      dark:text-red-300
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Suggestion */}

            <div
              className="
                mt-8
                rounded-2xl
                border
                border-blue-200
                bg-blue-50
                p-5
                dark:border-blue-900
                dark:bg-blue-950/40
              "
            >
              <div className="flex items-start gap-3">
                <Sparkles className="mt-1 h-5 w-5 text-blue-600" />

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    AI Suggestion
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    Add Docker, Redis, AWS, and System Design projects
                    to improve ATS compatibility and increase interview
                    chances.
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
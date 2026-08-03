"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background */}

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-r
        from-blue-600
        via-indigo-600
        to-violet-600
      "
      />

      {/* Blur Circles */}

      <div
        className="
        absolute
        -left-20
        top-10
        h-72
        w-72
        rounded-full
        bg-white/10
        blur-3xl
      "
      />

      <div
        className="
        absolute
        -right-20
        bottom-0
        h-80
        w-80
        rounded-full
        bg-white/10
        blur-3xl
      "
      />

      <div
        className="
        relative
        mx-auto
        max-w-5xl
        px-4
        text-center
        sm:px-6
        lg:px-8
      "
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
        >
          {/* Badge */}

          <div
            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-white/20
            bg-white/10
            px-5
            py-2
            text-sm
            font-medium
            text-white
            backdrop-blur-xl
          "
          >
            <Sparkles className="h-4 w-4" />

            AI Powered Career Growth
          </div>

          {/* Heading */}

          <h2
            className="
            mt-8
            text-4xl
            font-extrabold
            tracking-tight
            text-white
            sm:text-5xl
            lg:text-6xl
          "
          >
            Build a Resume
            <br />
            Recruiters Want to Read
          </h2>

          {/* Description */}

          <p
            className="
            mx-auto
            mt-8
            max-w-2xl
            text-lg
            leading-8
            text-blue-100
          "
          >
            Join thousands of developers improving
            their resumes with AI-powered analysis,
            ATS optimization, and intelligent job matching.
          </p>

                    {/* Buttons */}

          <div
            className="
              mt-10
              flex
              flex-col
              items-center
              justify-center
              gap-4
              sm:flex-row
            "
          >
            <Link href="/signup">
              <Button
                size="lg"
                variant="secondary"
                className="
                  h-12
                  rounded-xl
                  px-8
                  text-base
                  shadow-xl
                "
              >
                Get Started Free

                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>

            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="
                  h-12
                  rounded-xl
                  border-white/30
                  bg-white/10
                  px-8
                  text-base
                  text-white
                  backdrop-blur-md
                  hover:bg-white/20
                  hover:text-white
                "
              >
                Sign In
              </Button>
            </Link>
          </div>

          {/* Stats */}

          <div
            className="
              mt-16
              grid
              gap-6
              sm:grid-cols-3
            "
          >
            <div
              className="
                rounded-2xl
                border
                border-white/15
                bg-white/10
                p-6
                backdrop-blur-xl
              "
            >
              <h3 className="text-4xl font-bold text-white">
                95%
              </h3>

              <p className="mt-2 text-blue-100">
                ATS Compatibility Improvement
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-white/15
                bg-white/10
                p-6
                backdrop-blur-xl
              "
            >
              <h3 className="text-4xl font-bold text-white">
                AI
              </h3>

              <p className="mt-2 text-blue-100">
                Personalized Resume Suggestions
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-white/15
                bg-white/10
                p-6
                backdrop-blur-xl
              "
            >
              <h3 className="text-4xl font-bold text-white">
                24/7
              </h3>

              <p className="mt-2 text-blue-100">
                Resume Analysis Available
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
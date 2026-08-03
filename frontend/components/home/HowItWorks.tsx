"use client";

import { motion } from "framer-motion";

import {
  Upload,
  Brain,
  SearchCheck,
  BadgeCheck,
} from "lucide-react";

const steps = [
  {
    title: "Upload Resume",
    description:
      "Upload your resume securely in PDF format.",
    icon: Upload,
  },
  {
    title: "AI Analysis",
    description:
      "Our AI analyzes your resume and finds improvement opportunities.",
    icon: Brain,
  },
  {
    title: "Job Match",
    description:
      "Compare your resume against any job description instantly.",
    icon: SearchCheck,
  },
  {
    title: "Improve Resume",
    description:
      "Receive ATS score and personalized suggestions.",
    icon: BadgeCheck,
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="
        bg-white
        py-24
        dark:bg-zinc-900
      "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mx-auto max-w-3xl text-center"
        >

          <h2
            className="
              text-4xl
              font-bold
              tracking-tight
              text-slate-900
              dark:text-white
              sm:text-5xl
            "
          >
            How DevPilot Works
          </h2>

          <p
            className="
              mt-6
              text-lg
              leading-8
              text-slate-600
              dark:text-slate-300
            "
          >
            Improve your resume in four simple steps
            using AI-powered analysis.
          </p>

        </motion.div>

        {/* Timeline */}

        <div
          className="
            relative
            mt-20
            grid
            gap-14
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
                      {/* Desktop Timeline Line */}

          <div
            className="
              absolute
              left-0
              right-0
              top-8
              hidden
              h-0.5
              bg-gradient-to-r
              from-blue-500
              via-indigo-500
              to-purple-500
              xl:block
            "
          />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Number */}

                <div
                  className="
                    z-10
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-r
                    from-blue-600
                    to-indigo-600
                    text-xl
                    font-bold
                    text-white
                    shadow-xl
                  "
                >
                  {index + 1}
                </div>

                {/* Card */}

                <motion.div
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="
                    mt-8
                    flex
                    w-full
                    flex-1
                    flex-col
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    p-8
                    shadow-lg
                    transition-all
                    duration-300
                    hover:shadow-2xl
                    dark:border-zinc-800
                    dark:bg-zinc-950
                  "
                >
                  {/* Icon */}

                  <div
                    className="
                      mx-auto
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-blue-100
                      dark:bg-blue-900/30
                    "
                  >
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>

                  {/* Title */}

                  <h3
                    className="
                      mt-6
                      text-2xl
                      font-bold
                      text-slate-900
                      dark:text-white
                    "
                  >
                    {step.title}
                  </h3>

                  {/* Description */}

                  <p
                    className="
                      mt-4
                      flex-grow
                      leading-7
                      text-slate-600
                      dark:text-slate-300
                    "
                  >
                    {step.description}
                  </p>

                  {/* Bottom Line */}

                  <div
                    className="
                      mt-8
                      flex
                      items-center
                      justify-center
                      gap-2
                      text-sm
                      font-semibold
                      text-blue-600
                    "
                  >
                    Step {index + 1}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
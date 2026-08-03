"use client";

import { motion } from "framer-motion";

import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  FileText,
  Target,
} from "lucide-react";

const features = [
  {
    title: "Resume Analysis",
    description:
      "Receive AI-powered feedback to improve your resume and increase interview opportunities.",
    icon: FileText,
    color: "text-blue-600",
    bg: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    title: "AI Suggestions",
    description:
      "Get personalized recommendations based on industry standards and recruiter expectations.",
    icon: BrainCircuit,
    color: "text-violet-600",
    bg: "bg-violet-100 dark:bg-violet-900/30",
  },
  {
    title: "ATS Optimization",
    description:
      "Ensure your resume passes Applicant Tracking Systems with higher compatibility.",
    icon: Target,
    color: "text-green-600",
    bg: "bg-green-100 dark:bg-green-900/30",
  },
  {
    title: "Job Matching",
    description:
      "Compare your resume against any job description and identify missing skills instantly.",
    icon: Briefcase,
    color: "text-orange-600",
    bg: "bg-orange-100 dark:bg-orange-900/30",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="
      relative
      overflow-hidden
      bg-slate-50
      py-24
      dark:bg-zinc-950
    "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.6 }}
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
            Everything You Need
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
            DevPilot combines AI, ATS optimization,
            and job matching into one seamless platform
            to help developers build better resumes.
          </p>

        </motion.div>

        <div
          className="
          mt-20
          grid
          gap-8
          md:grid-cols-2
          xl:grid-cols-4
        "
        >

                      {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="
                  group
                  relative
                  flex
                  h-full
                  flex-col
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white/80
                  p-8
                  shadow-lg
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:shadow-2xl
                  dark:border-zinc-800
                  dark:bg-zinc-900/80
                "
              >
                {/* Background Glow */}

                <div
                  className="
                    absolute
                    right-0
                    top-0
                    h-32
                    w-32
                    rounded-full
                    bg-blue-500/5
                    blur-3xl
                    transition-opacity
                    duration-300
                    group-hover:opacity-100
                  "
                />

                {/* Icon */}

                <div
                  className={`
                    ${feature.bg}
                    mb-6
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                  `}
                >
                  <Icon className={`h-8 w-8 ${feature.color}`} />
                </div>

                {/* Title */}

                <h3
                  className="
                    text-2xl
                    font-bold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {feature.title}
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
                  {feature.description}
                </p>

                {/* Learn More */}

                <button
                  className="
                    mt-8
                    flex
                    items-center
                    gap-2
                    text-sm
                    font-semibold
                    text-blue-600
                    transition-all
                    group-hover:gap-4
                  "
                >
                  Learn More

                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;

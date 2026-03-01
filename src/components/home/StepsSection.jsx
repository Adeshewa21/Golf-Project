"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { STEPS_IMAGES } from "../../lib/media";

const steps = [
  {
    step: "STEP 1",
    title: "Detect",
    description:
      "The key to consistency is understanding your swing fault. GolfMotion reveals what's happening in your swing and guides you with a tailored plan.",
    alt: "Golfer analyzing swing - detect swing faults",
  },
  {
    step: "STEP 2",
    title: "Fix",
    description:
      "Learning the right movement is tough. That's why we've taken the best golf drills and made them interactive, helping you fix your swing faster.",
    alt: "Golfer practicing putting drill - fix your swing",
  },
  {
    step: "STEP 3",
    title: "Progress",
    description:
      "Your swing will evolve and change, and there's always something to improve. GolfMotion gives you the right drills to work on as you progress.",
    alt: "Golfers on course - track your progress",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const StepsSection = () => {
  return (
    <section className="bg-white py-12 dark:bg-gray-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid gap-8 md:grid-cols-3 md:gap-12"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              variants={cardVariant}
              className="overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-800 dark:shadow-gray-900/50"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={STEPS_IMAGES[i]}
                  alt={step.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={90}
                  priority={i === 0}
                />
              </div>
              <div className="p-6 sm:p-8">
                <span className="text-sm font-semibold uppercase text-primary">
                  {step.step}
                </span>
                <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">{step.title}</h2>
                <p className="mt-4 text-gray-600 dark:text-gray-300">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StepsSection;

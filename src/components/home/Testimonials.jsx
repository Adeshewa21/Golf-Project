"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeInUp } from "../shared/AnimateOnScroll";
import { TESTIMONIAL_IMAGES } from "../../lib/media";

const testimonials = [
  {
    name: "Stephen Ngo",
    handle: "@stephenngo",
    text: "I picked up my GolfMotion unit two weeks ago. So easy to use. GolfMotion got me to set my wrist at the proper position at the top, and then through to impact and release. I'm now compressing my irons like I've never ever done before.",
    alt: "Stephen Ngo",
  },
  {
    name: "Michael Brisbane",
    title: "PGA Director of Instruction",
    text: "For the first time in my years of teaching I feel like golfers can actually understand and improve their wrist positions. GolfMotion gives drills on how to get the right feel and how to monitor it.",
    alt: "Michael Brisbane",
  },
  {
    name: "Daniel Evans",
    handle: "@DanielEvans",
    text: "Used it for the first time yesterday. Trying to cure my horrendous slice. Today for the first time I felt confident that my ball wasn't going to be in a different city. Hitting the ball straight. Long may it continue.",
    alt: "Daniel Evans",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Testimonials = () => {
  return (
    <section className="bg-gray-50 py-20 dark:bg-gray-900 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
            Testimonials & News
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-gray-400">
            Real results from 53,000+ happy customers
          </p>
        </FadeInUp>
        <motion.div
          className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={card}
              className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800 dark:shadow-gray-900/50 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={TESTIMONIAL_IMAGES[i]}
                    alt={t.alt}
                    fill
                    className="object-cover"
                    quality={90}
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  {(t.handle || t.title) && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.handle || t.title}</p>
                  )}
                </div>
              </div>
              <p className="mt-4 text-gray-600 dark:text-gray-300">&ldquo;{t.text}&rdquo;</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

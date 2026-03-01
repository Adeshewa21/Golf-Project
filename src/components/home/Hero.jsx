"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HERO_VIDEO, HERO_POSTER } from "../../lib/media";

const Hero = () => {
  return (
    <section className="relative min-h-[75vh] overflow-hidden bg-dark sm:min-h-[85vh]">
      {/* Video underlay - behind "Train like a Pro" */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster={HERO_POSTER}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-dark/70" aria-hidden />
      </div>

      {/* Hero content - on top of video */}
      <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-center px-4 py-12 sm:min-h-[85vh] sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Train like a Pro
          </motion.h1>
          <motion.p
            className="mx-auto mt-4 max-w-2xl text-base text-gray-300 sm:mt-6 sm:text-lg md:text-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Unlock the fastest path to a better golf swing.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Link
                href="/products"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-primary px-8 py-4 font-semibold text-dark hover:bg-primary-light"
              >
                Get GolfMotion Now
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Link
                href="#tiers"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-white px-8 py-4 font-semibold text-white hover:bg-white/10"
              >
              Explore tiers
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

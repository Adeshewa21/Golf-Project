"use client";

import { motion } from "framer-motion";

const defaultVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export function AnimateOnScroll({
  children,
  className = "",
  variants = defaultVariants,
  once = true,
  amount = 0.2,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const ease = [0.25, 0.46, 0.45, 0.94];

export function FadeInUp({ children, delay = 0, className = "" }) {
  return (
    <AnimateOnScroll
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease, delay },
        },
      }}
      className={className}
    >
      {children}
    </AnimateOnScroll>
  );
}

export function FadeInLeft({ children, delay = 0, className = "" }) {
  return (
    <AnimateOnScroll
      variants={{
        hidden: { opacity: 0, x: -60 },
        visible: {
          opacity: 1,
          x: 0,
          transition: { duration: 0.6, ease, delay },
        },
      }}
      className={className}
    >
      {children}
    </AnimateOnScroll>
  );
}

export function FadeInRight({ children, delay = 0, className = "" }) {
  return (
    <AnimateOnScroll
      variants={{
        hidden: { opacity: 0, x: 60 },
        visible: {
          opacity: 1,
          x: 0,
          transition: { duration: 0.6, ease, delay },
        },
      }}
      className={className}
    >
      {children}
    </AnimateOnScroll>
  );
}

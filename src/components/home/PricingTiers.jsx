"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeInUp } from "../shared/AnimateOnScroll";
import { PRICING_IMAGES } from "../../lib/media";

const tiers = [
  {
    name: "Core",
    subtitle: "GolfMotion Core",
    price: 345,
    alt: "Core tier - full swing training",
    features: [
      "Full swing virtual coach",
      "Full swing analysis",
      "Personalized drills & swing thoughts",
    ],
    cta: "Explore Core",
    href: "/products/core",
  },
  {
    name: "Plus",
    subtitle: "GolfMotion Plus",
    price: 495,
    alt: "Plus tier - putting coach",
    features: [
      "Everything in Core",
      "Putting virtual coach",
      "Putting analysis",
      "Putting drills & swing thoughts",
    ],
    cta: "Explore Plus",
    href: "/products/plus",
  },
  {
    name: "Pro",
    subtitle: "GolfMotion Pro",
    price: 995,
    alt: "Pro tier - advanced metrics",
    features: [
      "Everything in Plus",
      "Tour player comparison",
      "Advanced wrist metrics",
      "Multi-player profiles",
    ],
    cta: "Explore Pro",
    href: "/products/pro",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const PricingTiers = () => {
  return (
    <section id="tiers" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
            Same hardware, three tiers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-gray-400">
            Everything you need to start training like a pro.
          </p>
        </FadeInUp>
        <motion.div
          className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              variants={card}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:shadow-gray-900/50"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={PRICING_IMAGES[i]}
                  alt={tier.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={90}
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="text-sm font-semibold uppercase text-primary">
                {tier.name}
              </h3>
              <p className="mt-2 text-xl font-bold text-gray-900 dark:text-white">{tier.subtitle}</p>
              <p className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">${tier.price}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={tier.href}
                className="mt-6 flex min-h-[48px] items-center justify-center rounded-full bg-primary py-3 font-semibold text-dark hover:bg-primary-dark sm:mt-8"
              >
                {tier.cta}
              </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingTiers;

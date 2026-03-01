"use client";

import Link from "next/link";
import { FadeInUp } from "../shared/AnimateOnScroll";

const UpgradeCTA = () => {
  return (
    <section className="bg-dark py-12 sm:py-16">
      <FadeInUp className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-white sm:text-2xl md:text-3xl">
          Already have a GolfMotion?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/90">
          All GolfMotion software tiers use the same sensor. Upgrade quick and easy!
        </p>
        <Link
          href="/upgrade"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-8 py-3 font-semibold text-dark hover:bg-primary-light sm:mt-8"
        >
          Upgrade my tier
        </Link>
      </FadeInUp>
    </section>
  );
};

export default UpgradeCTA;

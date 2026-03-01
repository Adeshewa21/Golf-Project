"use client";

import Image from "next/image";
import CheckoutButton from "../shared/CheckoutButton";
import { PRODUCT_HERO_IMAGES, STEPS_IMAGES, PRODUCTS_TESTIMONIAL_IMAGES } from "../../lib/media";
import IncludedWithPurchase from "./IncludedWithPurchase";
import ComparisonTable from "./ComparisonTable";
import ProductsTestimonials from "./ProductsTestimonials";
import ProductsFAQ from "./ProductsFAQ";

const steps = [
  {
    step: "STEP 1",
    title: "Detect",
    description:
      "The key to consistency is understanding your swing fault. GolfMotion reveals what's happening in your swing and guides you with a tailored plan.",
    alt: "Detect swing faults",
  },
  {
    step: "STEP 2",
    title: "Fix",
    description:
      "Learning the right movement is tough. That's why we've taken the best golf drills and made them interactive, helping you fix your swing faster.",
    alt: "Fix your swing",
  },
  {
    step: "STEP 3",
    title: "Progress",
    description:
      "Your swing will evolve and change, and there's always something to improve. GolfMotion gives you the right drills to work on as you progress.",
    alt: "Track your progress",
  },
];

export default function ProductDetail({ product }) {
  const { name, fullName, price, heroImage, whoIsItFor, firstStep, features } = product;

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-64 w-full sm:h-80 lg:h-96">
          <Image
            src={heroImage}
            alt={fullName}
            fill
            className="object-cover"
            priority
            quality={95}
          />
          <div className="absolute inset-0 bg-dark/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-2xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-lg">
              {fullName}
            </h1>
            <p className="mt-3 text-2xl font-bold text-white drop-shadow sm:mt-4 sm:text-3xl">${price}</p>
            <p className="mt-1 text-sm text-white/90 sm:mt-2 sm:text-base">4.5 (4542 reviews)</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-6 sm:gap-3">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white sm:px-4 sm:py-1.5 sm:text-sm">
                30 days trial
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white sm:px-4 sm:py-1.5 sm:text-sm">
                Free shipping
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white sm:px-4 sm:py-1.5 sm:text-sm">
                2-year warranty
              </span>
            </div>
            <CheckoutButton
              productId={name.toLowerCase()}
              className="mt-6 inline-flex min-h-[48px] w-full max-w-xs items-center justify-center rounded-full bg-primary px-8 py-4 font-semibold text-dark hover:bg-primary-dark hover:text-white disabled:opacity-70 sm:mt-8 sm:w-auto sm:max-w-none"
            >
              Buy {fullName}
            </CheckoutButton>
          </div>
        </div>
      </section>

      {/* Who is it for? */}
      <section className="bg-white py-16 dark:bg-gray-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
            Who is {fullName} for?
          </h2>
          <div className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 md:grid-cols-3">
            {whoIsItFor.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800 sm:p-8"
              >
                <div className="relative mx-auto h-32 w-full max-w-xs overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-6 font-semibold text-gray-900 dark:text-white">{item.title}</p>
                <p className="mt-2 text-gray-600 dark:text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detect, Fix, Progress */}
      <section className="bg-gray-50 py-16 dark:bg-gray-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.step} className="overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-800 dark:shadow-gray-900/50">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={STEPS_IMAGES[i]}
                    alt={s.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-8">
                  <span className="text-sm font-semibold uppercase text-primary">{s.step}</span>
                  <h3 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">{s.title}</h3>
                  <p className="mt-4 text-gray-600 dark:text-gray-300">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First step to better feel */}
      <section className="bg-white py-16 dark:bg-gray-900 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Your first step to a better feel
          </h2>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">{firstStep}</p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16 dark:bg-gray-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col rounded-2xl bg-white p-8 shadow-sm dark:bg-gray-800 dark:shadow-gray-900/50">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{f.title}</h3>
                <p className="mt-4 text-gray-600 dark:text-gray-300">{f.description}</p>
                {f.image && (
                  <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                      src={f.image}
                      alt={f.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <IncludedWithPurchase />

      {/* Shop With Confidence */}
      <section className="bg-white py-12 dark:bg-gray-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
            Shop With Confidence
          </h2>
          <div className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800 sm:p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-2xl">
                ✓
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">Try risk-free for 30 days</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Train anywhere with GolfMotion, and return it for a full refund if you don&apos;t love it.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800 sm:p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-2xl">
                🚚
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">Free worldwide shipping & returns</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Free shipping on all orders with no-cost and hassle-free returns.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800 sm:p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-2xl">
                🛡
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">2-year warranty</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                GolfMotion sensor protection for up to 2 years. Warranty terms apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ComparisonTable />
      <ProductsTestimonials />
      <ProductsFAQ />
    </div>
  );
}

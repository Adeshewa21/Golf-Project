"use client";

import Link from "next/link";
import { FadeInUp } from "../shared/AnimateOnScroll";

const features = [
  ["Full swing virtual coach", true, true, true],
  ["Full swing analysis", true, true, true],
  ["Drills & swing thoughts", true, true, true],
  ["Putting virtual coach", false, true, true],
  ["Putting analysis", false, true, true],
  ["Putting drills & swing thoughts", false, true, true],
  ["Tour player comparisons", false, false, true],
  ["Advanced wrist metrics", false, false, true],
  ["Multiple profiles", false, false, true],
];

const ComparisonTable = () => (
  <section className="overflow-x-auto bg-gray-50 py-20 dark:bg-gray-900 sm:py-28">
    <FadeInUp className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
        Get more features for less
      </h2>
      <div className="mt-12 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:shadow-gray-900/50 px-0 sm:overflow-visible">
        <div className="min-w-[600px] sm:min-w-0">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-700/50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 dark:text-white sm:px-6 sm:py-4 sm:text-sm">Feature</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-primary sm:px-6 sm:py-4 sm:text-sm">Core</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-primary sm:px-6 sm:py-4 sm:text-sm">Plus</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-primary sm:px-6 sm:py-4 sm:text-sm">Pro</th>
            </tr>
          </thead>
          <tbody>
            {features.map(([feature, core, plus, pro], i) => (
              <tr
                key={feature}
                className={`border-b border-gray-100 dark:border-gray-700 ${i % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50/50 dark:bg-gray-800/70"}`}
              >
                <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 sm:px-6 sm:py-4">{feature}</td>
                <td className="px-3 py-3 text-center sm:px-6 sm:py-4">
                  {core ? (
                    <span className="text-primary">✓</span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-3 py-3 text-center sm:px-6 sm:py-4">
                  {plus ? (
                    <span className="text-primary">✓</span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-3 py-3 text-center sm:px-6 sm:py-4">
                  {pro ? (
                    <span className="text-primary">✓</span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <div className="flex flex-col gap-3 border-t border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-700/30 sm:flex-row sm:gap-4 sm:p-6">
          <Link
            href="/products/core"
            className="min-h-[44px] flex-1 rounded-full bg-primary py-3 text-center text-sm font-semibold text-dark hover:bg-primary-dark hover:text-white sm:py-3"
          >
            Explore Core
          </Link>
          <Link
            href="/products/plus"
            className="min-h-[44px] flex-1 rounded-full bg-primary py-3 text-center text-sm font-semibold text-dark hover:bg-primary-dark hover:text-white"
          >
            Explore Plus
          </Link>
          <Link
            href="/products/pro"
            className="min-h-[44px] flex-1 rounded-full bg-primary py-3 text-center text-sm font-semibold text-dark hover:bg-primary-dark hover:text-white"
          >
            Explore Pro
          </Link>
        </div>
      </div>
    </FadeInUp>
  </section>
);

export default ComparisonTable;

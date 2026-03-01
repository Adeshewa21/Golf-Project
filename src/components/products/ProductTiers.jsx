import Link from "next/link";

const tiers = [
  {
    name: "Core",
    subtitle: "GolfMotion Core",
    price: 345,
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

const ProductTiers = () => (
  <section className="py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
        Same hardware, three tiers
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-gray-400">
        Everything you need to start training like a pro — the GolfMotion sensor, app access, and step-by-step guided drills.
      </p>
      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:shadow-gray-900/50"
          >
            <h3 className="text-sm font-semibold uppercase text-primary">{tier.name}</h3>
            <p className="mt-2 text-xl font-bold text-gray-900 dark:text-white">{tier.subtitle}</p>
            <p className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">${tier.price}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-medium text-gray-600 dark:text-gray-400">
              Included with your purchase:
            </p>
            <ul className="mt-1 space-y-1 text-sm text-gray-500 dark:text-gray-400">
              <li>• 30-day money-back guarantee</li>
            </ul>
            <Link
              href={tier.href}
              className="mt-8 rounded-full bg-primary py-3 text-center font-semibold text-dark hover:bg-primary-dark hover:text-white"
            >
              {tier.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductTiers;

"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do I have to pay a subscription fee?",
    a: "No, there is no weekly, monthly or annual fee. When purchasing a sensor, you receive a lifetime license with it with access to free app updates.",
  },
  {
    q: "What is the difference between Core, Plus and Pro?",
    a: "GolfMotion Core - virtual coaching for your full swing through guided practice and drills. GolfMotion Plus - everything in Core + virtual coaching for putting. GolfMotion Pro - everything in Plus + advanced wrist metrics, multi-player profiles, PGA Tour data library. You can upgrade to a higher tier at any time to access more features.",
  },
  {
    q: "What platforms do you support?",
    a: "GolfMotion Golf app is available on iOS (iPhone and iPad) and Android devices.",
  },
  {
    q: "What do I need to train with GolfMotion?",
    a: "To analyse your full swing, you will need to hit a golf ball at a range or simulator. You can also use the in-app drills to practice specific positions without hitting a ball.",
  },
  {
    q: "Can I upgrade to a higher feature set?",
    a: "Yes, you can upgrade your GolfMotion tier at any time. This is a software upgrade, and you will not need to exchange your sensor to start using the new features.",
  },
  {
    q: "Does GolfMotion come with a warranty?",
    a: "Yes, all sensors have a 2-year warranty for hardware defects due to manufacturing or transportation errors.",
  },
  {
    q: "What is your return policy?",
    a: "All purchases in the GolfMotion store have a 30-day return policy, including upgrades. The return period begins once you receive the product.",
  },
  {
    q: "Does GolfMotion work for left-handed golfers?",
    a: "Yes, GolfMotion works for right-handed and left-handed players. Before calibrating the device, the app will let you select your playing side.",
  },
  {
    q: "Do you offer international shipping?",
    a: "Yes, GolfMotion has a free worldwide shipping policy. Please note that some countries may require you to pay an import tax.",
  },
  {
    q: "Can I see PGA Tour swing patterns?",
    a: "GolfMotion virtual coaching is developed based on data from PGA Tour players, with an example swing benchmark available. GolfMotion Pro users have access to the PGA Tour player swing library to explore and use as benchmarks.",
  },
];

const ProductsFAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-gray-50 py-20 dark:bg-gray-900 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-12 space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left font-medium text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700/50"
              >
                {faq.q}
                <span className="text-xl text-primary">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <div className="border-t border-gray-100 px-6 py-4 text-gray-600 dark:border-gray-700 dark:text-gray-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsFAQ;

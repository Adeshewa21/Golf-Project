"use client";

import Image from "next/image";
import { FadeInLeft, FadeInRight } from "../shared/AnimateOnScroll";
import { FEATURE_IMAGES } from "../../lib/media";

const sections = [
  {
    title: "Portable. Comfortable. Ready to Train.",
    description:
      "GolfMotion's lightweight design lets you practice freely from the driving range to your living room.",
    alt: "Portable golf training - practice at the driving range",
  },
  {
    title: "Train for Consistency, Play with Confidence",
    description:
      "You already know what a great shot feels like. GolfMotion helps you repeat it—finding what's off in your swing and guiding you with drills to correct it.",
    subItems: ["Shot direction", "Distance", "Impact", "Putting"],
    alt: "Golfer training for consistency",
  },
  {
    title: "Train anywhere",
    description:
      "Training shouldn't stop at the range. With GolfMotion's lightweight design and instant feedback, you can sharpen your swing anywhere.",
    alt: "Train anywhere - indoor and outdoor golf practice",
  },
  {
    title: "Fast and easy setup",
    description:
      "From bag to swing in under 60 seconds. Just strap it on, connect, and you're ready to go.",
    alt: "Fast setup - golf ball ready to play",
  },
  {
    title: "Coaching feedback",
    description:
      "All your swing data transformed into real-time feedback. See what to adjust immediately and learn the right motion faster.",
    alt: "Real-time coaching feedback on your swing",
  },
  {
    title: "Precision Where It Counts",
    description:
      "With 800 measurements per second, GolfMotion dissects your swing in detail and highlights the key areas to improve.",
    alt: "Precision putting and shot analysis",
  },
];

const FeatureSections = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      {sections.map((s, i) => {
        const ImageWrapper = i % 2 === 1 ? FadeInLeft : FadeInRight;
        const ContentWrapper = i % 2 === 1 ? FadeInRight : FadeInLeft;
        return (
        <div
          key={s.title}
          className={`flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"}`}
        >
          {/* Large image - slides in from opposite side */}
          <ImageWrapper className="relative min-h-[220px] w-full flex-1 sm:min-h-[280px] md:min-h-[400px]">
            <Image
              src={FEATURE_IMAGES[i]}
              alt={s.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={90}
            />
          </ImageWrapper>
          <ContentWrapper className="flex flex-1 flex-col justify-center bg-white p-6 dark:bg-gray-800 sm:p-8 md:p-12 lg:p-16">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl md:text-3xl">
              {s.title}
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">{s.description}</p>
            {s.subItems && (
              <ul className="mt-4 space-y-2">
                {s.subItems.map((item) => (
                  <li key={item} className="font-medium text-gray-700 dark:text-gray-300">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </ContentWrapper>
        </div>
        );
      })}
    </section>
  );
};

export default FeatureSections;

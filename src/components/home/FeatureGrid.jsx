import Link from "next/link";
import Image from "next/image";
import { FEATURE_GRID_IMAGES } from "../../lib/media";

const features = [
  {
    title: "Detect",
    description: "Understand your swing fault. GolfMotion reveals what's happening in your swing and guides you with a tailored plan.",
    cta: "Learn more",
    href: "/products",
  },
  {
    title: "Fix",
    description: "Interactive drills based on the best golf techniques. Fix your swing faster with real-time feedback.",
    cta: "Fix your swing",
    href: "/products",
  },
  {
    title: "Progress",
    description: "Your swing evolves. GolfMotion gives you the right drills to work on as you progress and improve.",
    cta: "Start progressing",
    href: "/products",
  },
  {
    title: "Full Swing Virtual Coach",
    description: "Get personalized coaching for your full swing. Analysis, drills, and swing thoughts tailored to you.",
    cta: "Explore Core",
    href: "/products/core",
  },
  {
    title: "Putting Coach",
    description: "Master the greens. Putting virtual coach, analysis, and drills for lower scores.",
    cta: "Explore Plus",
    href: "/products/plus",
  },
  {
    title: "Train Anywhere",
    description: "Lightweight design and instant feedback. Sharpen your swing at the range, simulator, or home.",
    cta: "Get GolfMotion",
    href: "/products",
  },
];

const FeatureGrid = () => (
  <section className="bg-gray-50 py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
        One sensor,
        <br />
        <span className="text-primary">Endless possibilities</span>
      </h2>
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={FEATURE_GRID_IMAGES[i]}
                alt={f.title}
                fill
                className="object-cover transition group-hover:scale-105"
                quality={90}
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900">{f.title}</h3>
              <p className="mt-3 text-gray-600">{f.description}</p>
              <Link
                href={f.href}
                className="mt-4 inline-flex font-semibold text-primary hover:underline"
              >
                {f.cta} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeatureGrid;

import Image from "next/image";
import { FEATURE_IMAGES } from "../../lib/media";

const features = [
  {
    title: "Portable. Comfortable. Ready to Train.",
    description:
      "GolfMotion's lightweight design lets you practice freely from the driving range to your living room.",
    alt: "Golfers on driving range",
  },
  {
    title: "Train for Consistency, Play with Confidence",
    description:
      "You already know what a great shot feels like. GolfMotion helps you repeat it—finding what's off in your swing and guiding you with drills to correct it.",
    alt: "Golfer practicing swing",
  },
  {
    title: "Train anywhere",
    description:
      "Training shouldn't stop at the range. With GolfMotion's lightweight design and instant feedback, you can sharpen your swing anywhere.",
    alt: "Indoor golf practice",
  },
  {
    title: "Fast and easy setup",
    description:
      "From bag to swing in under 60 seconds. Just strap it on, connect, and you're ready to go.",
    alt: "Golf ball ready to play",
  },
  {
    title: "Coaching feedback",
    description:
      "All your swing data transformed into real-time feedback. See what to adjust immediately and learn the right motion faster.",
    alt: "Golf swing coaching",
  },
  {
    title: "Precision Where It Counts",
    description:
      "With 800 measurements per second, GolfMotion dissects your swing in detail and highlights the key areas to improve.",
    alt: "Precision putting",
  },
];

const ProductFeatures = () => {
  return (
    <section className="bg-gray-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
          Same hardware, three tiers
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
          Everything you need to start training like a pro—the GolfMotion sensor, app access, and step-by-step guided drills.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={FEATURE_IMAGES[i]}
                  alt={f.alt}
                  fill
                  className="object-cover"
                  quality={90}
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-gray-600">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;

import Title from "../components/Title";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-gray-900">
      <Title
        title="About Us | GolfMotion"
        description="Learn about GolfMotion — our mission to help golfers train like pros with wrist angle technology and data-driven coaching."
      />
      {/* Hero */}
      <section className="bg-dark py-16 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl">
            About GolfMotion
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            We&apos;re on a mission to help every golfer unlock their potential through better understanding of their swing.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 dark:bg-gray-900 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
            Our Mission
          </h2>
          <p className="mt-8 text-center text-lg text-gray-600 dark:text-gray-300">
            GolfMotion was built on a simple idea: what if every golfer could see exactly what their wrists were doing during the swing? We combine wearable sensor technology with virtual coaching so you get the clarity professionals have — without the guesswork. Whether you&apos;re working on your full swing or your putting stroke, GolfMotion gives you the data and drills to improve faster.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
            Our Story
          </h2>
          <p className="mt-8 text-center text-lg text-gray-600 dark:text-gray-300">
            Founded by golfers and engineers who were frustrated by the lack of objective feedback in swing training, GolfMotion brings professional-grade wrist angle measurement to your practice. We work with coaches, fitters, and everyday players to make wrist data accessible and actionable. Today, tens of thousands of golfers use GolfMotion to detect, fix, and track their progress.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 dark:bg-gray-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
            What We Stand For
          </h2>
          <div className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:shadow-gray-900/50 sm:p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-2xl font-bold text-primary">
                1
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Clarity Over Complexity</h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                We give you the key data you need — no overwhelming analytics, just clear insights you can act on.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:shadow-gray-900/50 sm:p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-2xl font-bold text-primary">
                2
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Science-Driven Training</h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                Our drills and feedback are built on research and data from top coaches and tour players.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:shadow-gray-900/50 sm:p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-2xl font-bold text-primary">
                3
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Accessible to Everyone</h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                From beginners to pros, GolfMotion is designed to help every golfer train smarter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Ready to Train Like a Pro?
          </h2>
          <p className="mt-6 text-gray-300">
            Join 53,000+ golfers who are improving with GolfMotion.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-8 py-4 font-semibold text-dark hover:bg-primary-dark hover:text-white sm:mt-10"
          >
            Explore GolfMotion
          </Link>
        </div>
      </section>
    </div>
  );
}

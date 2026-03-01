"use client";

import { FadeInUp } from "../shared/AnimateOnScroll";
import { HERO_VIDEO, HERO_POSTER } from "../../lib/media";

const VideoSection = () => {
  return (
    <section className="bg-white py-16 dark:bg-gray-900 sm:py-24">
      <FadeInUp className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">
          Train anywhere, any time
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-gray-400">
          See GolfMotion in action—lightweight, portable, and ready when you are.
        </p>
        {/* HackMotion-style video: full width, large aspect */}
        <div className="relative mx-auto mt-8 w-full overflow-hidden rounded-lg sm:mt-12">
          <video
            className="aspect-video w-full object-cover"
            poster={HERO_POSTER}
            controls
            playsInline
          >
            <source src={HERO_VIDEO} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </FadeInUp>
    </section>
  );
};

export default VideoSection;

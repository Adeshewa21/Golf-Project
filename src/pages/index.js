import Title from "../components/Title";
import dynamic from "next/dynamic";

const Hero = dynamic(() => import("../components/home/Hero"));
const StepsSection = dynamic(() => import("../components/home/StepsSection"));
const FeatureSections = dynamic(() => import("../components/home/FeatureSections"));
const PricingTiers = dynamic(() => import("../components/home/PricingTiers"));
const UpgradeCTA = dynamic(() => import("../components/home/UpgradeCTA"));
const ComparisonTable = dynamic(() => import("../components/products/ComparisonTable"));
const VideoSection = dynamic(() => import("../components/home/VideoSection"));
const Testimonials = dynamic(() => import("../components/home/Testimonials"));

export default function Home() {
  return (
    <div>
      <Title
        title="GolfMotion | Golf Swing Analyzer & Wrist Angle Training Aid"
        description="Train like a pro. GolfMotion reveals what's happening in your swing and guides you with tailored drills to improve faster."
      />
      <Hero />
      <StepsSection />
      <FeatureSections />
      <PricingTiers />
      <UpgradeCTA />
      <ComparisonTable />
      <VideoSection />
      <Testimonials />
    </div>
  );
}

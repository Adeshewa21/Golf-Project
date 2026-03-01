/**
 * High-quality golf media URLs for GolfMotion
 * Uses Pexels (w=1920, q=90) and Unsplash for best visual quality
 */

const pexels = (id, w = 1920, q = 90) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&q=${q}`;

// Hero
export const HERO_VIDEO =
  "https://videos.pexels.com/video-files/6573644/6573644-hd_1920_1080_30fps.mp4";
export const HERO_POSTER = pexels(1325673, 1920, 95);

// Steps (Detect, Fix, Progress) - high-quality golf action
export const STEPS_IMAGES = [
  pexels(1325673, 1440, 90), // Golfer swing analysis
  pexels(1325662, 1440, 90), // Putting drill
  pexels(1325687, 1440, 90), // Golf course progress
];

// Feature sections - varied, professional golf imagery
export const FEATURE_IMAGES = [
  pexels(1325687, 1440, 90), // Portable - driving range
  pexels(1325673, 1440, 90), // Consistency - golfer training
  pexels(1325662, 1440, 90), // Train anywhere
  pexels(2828723, 1440, 90), // Fast setup - golf ball
  pexels(1325673, 1440, 90), // Coaching feedback
  pexels(4398355, 1440, 90), // Precision putting
];

// Pricing tier cards
export const PRICING_IMAGES = [
  pexels(1325662, 800, 90), // Core - full swing
  pexels(4398355, 800, 90), // Plus - putting
  pexels(1325687, 800, 90), // Pro - advanced
];

// Testimonials - portrait-style
export const TESTIMONIAL_IMAGES = [
  pexels(2379004, 400, 90),
  pexels(2182970, 400, 90),
  pexels(614810, 400, 90),
];

// Product pages
export const PRODUCT_HERO_IMAGES = {
  core: pexels(1325673, 1920, 95),
  plus: pexels(1325662, 1920, 95),
  pro: pexels(1325687, 1920, 95),
};

// FeatureGrid & ProductFeatures - 800px for cards
export const FEATURE_GRID_IMAGES = [
  pexels(1325673, 800, 90),
  pexels(1325662, 800, 90),
  pexels(1325687, 800, 90),
  pexels(1325673, 800, 90),
  pexels(4398355, 800, 90),
  pexels(1325662, 800, 90),
];

// Products testimonials - 6 avatars
export const PRODUCTS_TESTIMONIAL_IMAGES = [
  pexels(2379004, 400, 90),
  pexels(2182970, 400, 90),
  pexels(2182970, 400, 90),
  pexels(614810, 400, 90),
  pexels(2379004, 400, 90),
  pexels(774909, 400, 90),
];

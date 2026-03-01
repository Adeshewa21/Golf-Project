import { PRODUCT_HERO_IMAGES, FEATURE_IMAGES } from "./media";

const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&q=90`;

export const productConfig = {
  core: {
    name: "Core",
    fullName: "GolfMotion Core",
    price: 345,
    heroImage: PRODUCT_HERO_IMAGES.core,
    whoIsItFor: [
      {
        title: "Golfers who want a guided coaching experience",
        description: "Step-by-step virtual coach helps you improve with tailored drills.",
        image: pexels(1325673),
      },
      {
        title: "Golfers new to wrist data and analysis",
        description: "Simple, clear metrics so you understand what to fix.",
        image: pexels(1325662),
      },
      {
        title: "Golfers who want to learn how wrist angles affect club-face",
        description: "See the connection between your wrist and ball direction.",
        image: pexels(4398355),
      },
    ],
    firstStep:
      "Discover the key wrist positions that control clubface direction and start building better motion from day one. GolfMotion includes guided drills like the Faldo drill, Motorcycle drill, and Casting drill — designed with top coaches to help you train smarter.",
    features: [
      {
        title: "Designed for Everyday Golfers",
        description:
          "Get the key data you need to start improving. No complex analytics, just clarity.",
        image: FEATURE_IMAGES[0],
      },
      {
        title: "Fast and easy setup",
        description: "From bag to swing in under 60 seconds. Just strap it on, connect, and you're ready to go.",
        image: FEATURE_IMAGES[3],
      },
    ],
  },
  plus: {
    name: "Plus",
    fullName: "GolfMotion Plus",
    price: 495,
    heroImage: PRODUCT_HERO_IMAGES.plus,
    whoIsItFor: [
      {
        title: "Golfers who want full swing + putting coaching",
        description: "Complete the picture with putting virtual coach and analysis.",
        image: pexels(4398355),
      },
      {
        title: "Golfers focused on improving on the greens",
        description: "Master your putting stroke with data-driven feedback.",
        image: pexels(1325662),
      },
      {
        title: "Golfers ready for the next level",
        description: "Everything in Core, plus putting drills and swing thoughts.",
        image: pexels(1325687),
      },
    ],
    firstStep:
      "Take your game from tee to green. GolfMotion Plus adds putting virtual coach, putting analysis, and putting drills — so you can work on your full swing and short game with one sensor.",
    features: [
      {
        title: "Full Swing + Putting",
        description:
          "Complete your game. Virtual coaching for both full swing and putting with interactive drills.",
        image: FEATURE_IMAGES[1],
      },
      {
        title: "Fast and easy setup",
        description: "From bag to swing in under 60 seconds. Same lightweight sensor, more features.",
        image: FEATURE_IMAGES[3],
      },
    ],
  },
  pro: {
    name: "Pro",
    fullName: "GolfMotion Pro",
    price: 995,
    heroImage: PRODUCT_HERO_IMAGES.pro,
    whoIsItFor: [
      {
        title: "Serious golfers and coaches",
        description: "Compare your swing to tour players and access advanced metrics.",
        image: pexels(1325687),
      },
      {
        title: "Golfers who want the complete picture",
        description: "Advanced wrist metrics and multi-player profiles for family or team.",
        image: pexels(1325673),
      },
      {
        title: "Instruction and fitting professionals",
        description: "Use tour player data and benchmarks in your teaching.",
        image: pexels(4398355),
      },
    ],
    firstStep:
      "The complete GolfMotion experience. Tour player comparison, advanced wrist metrics, and multi-player profiles — everything you need to train like a pro and teach like one too.",
    features: [
      {
        title: "Tour Player Comparison",
        description:
          "Compare your swing to PGA Tour players. Explore the swing library and use pro data as benchmarks.",
        image: FEATURE_IMAGES[5],
      },
      {
        title: "Advanced Wrist Metrics",
        description: "Deep dive into your wrist angles with professional-grade analytics and multi-player support.",
        image: FEATURE_IMAGES[4],
      },
    ],
  },
};

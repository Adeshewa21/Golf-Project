import Image from "next/image";
import { PRODUCTS_TESTIMONIAL_IMAGES } from "../../lib/media";

const testimonials = [
  {
    name: "Stephen Ngo",
    handle: "@stephenngo",
    text: "I picked up my GolfMotion unit two weeks ago. So easy to use (Gen X guy who hates tech gadgets). I was as low as an 8 but was frustratingly trending upwards, currently at a 10.7. GolfMotion got me to set my wrist at the proper position at the top, and then through to impact and release. I'm now compressing my irons like I've never ever done before.",
    alt: "Stephen Ngo",
  },
  {
    name: "Tedeno",
    handle: "@tedeno",
    text: "For the first time in my 82 years I feel like I am learning how to use my left wrist in the golf swing. For years instructors have told me about the importance of the left wrist in the swing but never how to use it. GolfMotion gives drills on how to get the right feel and how to monitor it. I just wish I had one of these years ago.",
    alt: "Tedeno",
  },
  {
    name: "Michael Brisbane",
    title: "PGA Director of Instruction",
    text: "For the first time in my years of teaching I feel like golfers can actually understand and improve their wrist positions. GolfMotion gives drills on how to get the right feel and how to monitor it.",
    alt: "Michael Brisbane",
  },
  {
    name: "Daniel Evans",
    handle: "@DanielEvans",
    text: "Used it for the first time yesterday. Trying to cure my horrendous slice. Spent 2 hours learning how to 'feel' the correct positions on my weaknesses. Today for the first time I felt confident that my ball wasn't going to be in a different city than the golf course. Hitting the ball straight. Long may it continue.",
    alt: "Daniel Evans",
  },
  {
    name: "Adam J. Grossman",
    handle: "@adamjgrossman",
    text: "Been really enjoying practicing with my GolfMotion. Brought it to my golftech lesson today and my coach was so impressed he showed his manager and they are considering ordering one for each coach. They have over 200 locations nationwide.",
    alt: "Adam J. Grossman",
  },
  {
    name: "Theresa",
    text: "Thank you — this is something my husband asked for - I've purchased it for his birthday — but I have no idea where he heard about GolfMotion.",
    alt: "Theresa",
  },
];

const ProductsTestimonials = () => (
  <section className="py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
        Real results, from
        <br />
        <span className="text-primary">53,000+ happy</span>
        <br />
        customers
      </h2>
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <div key={t.name} className="rounded-xl bg-white p-8 shadow-sm dark:bg-gray-800 dark:shadow-gray-900/50">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                <Image
                  src={PRODUCTS_TESTIMONIAL_IMAGES[i]}
                  alt={t.alt}
                  fill
                  className="object-cover"
                  quality={90}
                />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                {(t.handle || t.title) && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.handle || t.title}</p>
                )}
              </div>
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">&ldquo;{t.text}&rdquo;</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductsTestimonials;

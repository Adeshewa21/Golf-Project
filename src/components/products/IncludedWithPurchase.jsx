const items = [
  "GolfMotion sensor",
  "USB-C charging cable",
  "Glove clip",
  "Carry-case",
  "Strap",
];

const IncludedWithPurchase = () => (
  <section className="py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
        Included with your purchase
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-gray-400">
        You will receive a GolfMotion sensor, USB-C charging cable, Glove clip, carry-case and strap.
      </p>
      <ul className="mx-auto mt-12 flex max-w-md flex-wrap justify-center gap-4">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-gray-200 bg-white px-6 py-3 text-gray-700 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:shadow-gray-900/50"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default IncludedWithPurchase;

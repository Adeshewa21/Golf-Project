import Title from "../../components/Title";
import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-[60vh] px-4 py-20">
      <Title title="Checkout Cancelled | GolfMotion" description="Your checkout was cancelled." />
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-3xl font-bold text-gray-900">Checkout cancelled</h1>
        <p className="mt-4 text-gray-600">
          Your order was not completed. If you ran into any issues, feel free to try again or contact our support team.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/products"
            className="inline-block rounded-full bg-primary px-8 py-3 font-semibold text-dark hover:bg-primary-dark hover:text-white"
          >
            Browse Products
          </Link>
          <Link
            href="/support"
            className="inline-block rounded-full border-2 border-gray-300 px-8 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}

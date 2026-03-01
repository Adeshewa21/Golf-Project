import Title from "../../components/Title";
import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-[60vh] px-4 py-20">
      <Title title="Order Confirmed | GolfMotion" description="Your GolfMotion order was successful." />
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-5xl text-primary">
          ✓
        </div>
        <h1 className="mt-8 text-3xl font-bold text-gray-900">Thank you for your order!</h1>
        <p className="mt-4 text-gray-600">
          Your payment was successful. You will receive a confirmation email shortly with your order details and next steps.
        </p>
        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-primary px-8 py-3 font-semibold text-dark hover:bg-primary-dark hover:text-white"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

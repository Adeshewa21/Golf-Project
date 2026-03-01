import Title from "../components/Title";

export default function ShippingPage() {
  return (
    <div className="py-20">
      <Title title="Shipping | GolfMotion" description="Shipping information for GolfMotion orders." />
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Shipping</h1>
        <p className="mt-4 text-gray-600">Shipping and delivery information.</p>
      </div>
    </div>
  );
}

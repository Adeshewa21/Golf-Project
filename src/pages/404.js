import Link from "next/link";

export default function Custom404() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold text-gray-900">404</h1>
      <p className="mt-4 text-gray-600">Page not found.</p>
      <Link href="/" className="mt-8 rounded-full bg-primary px-8 py-3 font-semibold text-dark hover:bg-primary-dark hover:text-white">
        Go home
      </Link>
    </div>
  );
}

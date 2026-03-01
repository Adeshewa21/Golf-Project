import Link from "next/link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 dark:border-t dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase text-gray-900 dark:text-white">Products</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Home</Link></li>
              <li><Link href="/products" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Compare products</Link></li>
              <li><Link href="/products/core" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Core</Link></li>
              <li><Link href="/products/plus" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Plus</Link></li>
              <li><Link href="/products/pro" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Pro</Link></li>
              <li><Link href="/upgrade" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Upgrade your tier</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase text-gray-900 dark:text-white">About</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">About us</Link></li>
              <li><Link href="/blog" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Blog</Link></li>
              <li><Link href="/learning-center" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Learning center</Link></li>
              <li><Link href="/support" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Support</Link></li>
              <li><Link href="/shipping" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Shipping</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase text-gray-900 dark:text-white">Partner with us</h3>
            <ul className="space-y-2">
              <li><Link href="/partner-program" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Partner program</Link></li>
              <li><Link href="/careers" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Jobs & Careers</Link></li>
              <li><Link href="/find-coach" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Find a golf coach</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase text-gray-900 dark:text-white">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy-policy" className="text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-primary">Privacy policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          © {year} GolfMotion. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

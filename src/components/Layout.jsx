import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const Navbar = dynamic(() => import("./shared/Navbar"), { ssr: false });
const Footer = dynamic(() => import("./shared/Footer"), { ssr: false });

const Layout = ({ children }) => {
  const router = useRouter();
  const hideFooter = false;

  return (
    <main className="overflow-x-hidden bg-white dark:bg-gray-900">
      <Navbar />
      {children}
      {!hideFooter && <Footer />}
    </main>
  );
};

export default Layout;

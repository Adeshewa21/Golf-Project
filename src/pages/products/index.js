import Title from "../../components/Title";
import dynamic from "next/dynamic";

const ProductTiers = dynamic(() => import("../../components/products/ProductTiers"));
const ComparisonTable = dynamic(() => import("../../components/products/ComparisonTable"));
const UpgradeCTA = dynamic(() => import("../../components/home/UpgradeCTA"));
const IncludedWithPurchase = dynamic(() => import("../../components/products/IncludedWithPurchase"));
const ProductsTestimonials = dynamic(() => import("../../components/products/ProductsTestimonials"));
const ProductsFAQ = dynamic(() => import("../../components/products/ProductsFAQ"));

export default function ProductsPage() {
  return (
    <div className="bg-white dark:bg-gray-900">
      <Title
        title="GolfMotion Products | Compare & Choose Your Best Fit"
        description="Same hardware, three tiers. GolfMotion Core, Plus, and Pro — choose the perfect fit for your golf training."
      />
      <ProductTiers />
      <ComparisonTable />
      <UpgradeCTA />
      <IncludedWithPurchase />
      <ProductsTestimonials />
      <ProductsFAQ />
    </div>
  );
}

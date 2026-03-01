import Title from "../../components/Title";
import ProductDetail from "../../components/products/ProductDetail";
import { productConfig } from "../../lib/products";

export default function ProPage() {
  return (
    <div>
      <Title
        title="GolfMotion Pro | Tour Player Comparison & Advanced Metrics"
        description="GolfMotion Pro — everything in Plus plus tour player comparison, advanced wrist metrics, and multi-player profiles. $995."
      />
      <ProductDetail product={productConfig.pro} />
    </div>
  );
}

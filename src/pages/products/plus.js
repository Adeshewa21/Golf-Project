import Title from "../../components/Title";
import ProductDetail from "../../components/products/ProductDetail";
import { productConfig } from "../../lib/products";

export default function PlusPage() {
  return (
    <div>
      <Title
        title="GolfMotion Plus | Full Swing + Putting Virtual Coach"
        description="GolfMotion Plus — everything in Core plus putting virtual coach, analysis, and drills. $495. 30-day trial, free shipping."
      />
      <ProductDetail product={productConfig.plus} />
    </div>
  );
}

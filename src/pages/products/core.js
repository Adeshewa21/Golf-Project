import Title from "../../components/Title";
import ProductDetail from "../../components/products/ProductDetail";
import { productConfig } from "../../lib/products";

export default function CorePage() {
  return (
    <div>
      <Title
        title="GolfMotion Core | Wrist Angle Training Aid for Golf"
        description="GolfMotion Core — full swing virtual coach, analysis, and personalized drills. $345. 30-day trial, free shipping, 2-year warranty."
      />
      <ProductDetail product={productConfig.core} />
    </div>
  );
}

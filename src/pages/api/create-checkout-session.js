import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn("STRIPE_SECRET_KEY is not set. Add it to .env.local to enable checkout.");
}

const PRODUCTS = {
  core: { name: "GolfMotion Core", price: 34500 },
  plus: { name: "GolfMotion Plus", price: 49500 },
  pro: { name: "GolfMotion Pro", price: 99500 },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(500).json({
      error: "Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local",
    });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const { productId } = req.body;

  if (!productId || !PRODUCTS[productId]) {
    return res.status(400).json({ error: "Invalid product" });
  }

  const product = PRODUCTS[productId];
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: "Golf wrist angle training aid — 30-day trial, free shipping, 2-year warranty",
              images: ["https://images.pexels.com/photos/1325673/pexels-photo-1325673.jpeg?auto=compress&cs=tinysrgb&w=600"],
            },
            unit_amount: product.price,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout/cancel`,
      metadata: { productId },
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return res.status(500).json({ error: err.message || "Checkout failed" });
  }
}

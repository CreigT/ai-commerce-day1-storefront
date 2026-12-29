import Stripe from "stripe";
import { products } from "../../../lib/products";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2024-09-30.acacia",
});

export async function POST(req) {
  try {
    const formData = await req.formData();
    const productId = formData.get("productId");
    const product = products.find((p) => p.id === productId);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: product.recurring ? "subscription" : "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: product.price,
            recurring: product.recurring ? { interval: "month" } : undefined,
          },
          quantity: 1,
        },
      ],
      success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/shop`,
      metadata: { productId: product.id },
    });

    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Checkout failed. Check Stripe keys." }, { status: 500 });
  }
}
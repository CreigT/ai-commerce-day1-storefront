import { products } from "../../../lib/products";
import { notFound } from "next/navigation";
import Link from "next/link";

export default function ProductPage({ params }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) notFound();

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: "700px", margin: "0 auto", padding: "2rem" }}>
      <p><Link href="/shop">← Back to Shop</Link></p>
      <h1>{product.name}</h1>
      <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{product.priceDisplay}</p>
      <p>{product.description}</p>
      <ul>
        {product.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <form action="/api/checkout" method="POST">
        <input type="hidden" name="productId" value={product.id} />
        <button type="submit" style={{ background: "#16a34a", color: "white", padding: "0.75rem 1.5rem", fontSize: "1.1rem", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Checkout with Stripe
        </button>
      </form>
      <p style={{ fontSize: "0.85rem", color: "#666", marginTop: "1rem" }}>
        Secure payment powered by Stripe. You will be redirected to Stripe Checkout.
      </p>
    </div>
  );
}
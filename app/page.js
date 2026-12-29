import { products } from "../lib/products";

export const metadata = {
  title: process.env.NEXT_PUBLIC_STORE_NAME || "AI Commerce Store",
  description: process.env.NEXT_PUBLIC_STORE_TAGLINE || "Simple digital products",
};

export default function Home() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "AI Commerce Store";
  const tagline = process.env.NEXT_PUBLIC_STORE_TAGLINE || "Simple autonomous digital products.";

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{storeName}</h1>
        <p style={{ fontSize: "1.2rem", color: "#555" }}>{tagline}</p>
        <p style={{ marginTop: "1rem" }}>
          <a href="/shop" style={{ color: "#0066cc", textDecoration: "none", fontWeight: "bold" }}>Browse Products →</a>
        </p>
      </header>

      <section>
        <h2>How it works</h2>
        <ol>
          <li>Choose a product below.</li>
          <li>Pay securely with Stripe (cards, Apple Pay, etc.).</li>
          <li>Get instant access. No account required for one-time purchases.</li>
        </ol>
        <p>You are the legal owner. The AI agents handle everything else.</p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Featured</h2>
        <div style={{ display: "grid", gap: "1rem" }}>
          {products.slice(0, 2).map((p) => (
            <div key={p.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1rem" }}>
              <h3>{p.name} — {p.priceDisplay}</h3>
              <p>{p.description}</p>
              <a href={`/product/${p.id}`} style={{ color: "#0066cc" }}>View details</a>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ marginTop: "3rem", textAlign: "center", color: "#777", fontSize: "0.9rem" }}>
        <p>Support: {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}</p>
        <p>Autonomous AI Commerce System — Day 1 Module</p>
      </footer>
    </div>
  );
}
import { products } from "../../lib/products";
import Link from "next/link";

export default function Shop() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: "900px", margin: "0 auto", padding: "2rem" }}>
      <h1>Shop</h1>
      <p><Link href="/">← Home</Link></p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem", marginTop: "2rem" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1.25rem" }}>
            <h2 style={{ marginTop: 0 }}>{p.name}</h2>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{p.priceDisplay}</p>
            <p>{p.description}</p>
            <ul>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <Link href={`/product/${p.id}`} style={{ display: "inline-block", background: "#0066cc", color: "white", padding: "0.5rem 1rem", borderRadius: "4px", textDecoration: "none" }}>
              Buy Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
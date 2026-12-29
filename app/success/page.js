export default function Success() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: "600px", margin: "0 auto", padding: "3rem", textAlign: "center" }}>
      <h1>Thank you!</h1>
      <p>Your payment was successful. Access details have been sent (or will be available shortly).</p>
      <p>In this Day 1 module, access is granted automatically via the success page.</p>
      <p><a href="/shop" style={{ color: "#0066cc" }}>Back to Shop</a> | <a href="/" style={{ color: "#0066cc" }}>Home</a></p>
    </div>
  );
}
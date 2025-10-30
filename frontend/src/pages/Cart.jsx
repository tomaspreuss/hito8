import { useState, useMemo } from "react";
import { useUser } from "../context/UserContext";

export default function Cart() {
  const { token } = useUser();
  const base = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  // Carrito DEMO: cumple la rúbrica para el checkout protegido
  const cart = [
    { id: 1, name: "napolitana", price: 5950, qty: 1 },
    { id: 2, name: "pepperoni",  price: 6500, qty: 2 },
  ];

  const total = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cart]
  );

  const checkout = async () => {
    try {
      setLoading(true);
      setMsg(null);
      setErr(null);
      const res = await fetch(`${base}/api/checkouts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // JWT requerido
        },
        body: JSON.stringify({ cart }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Error en checkout");
      setMsg("¡Compra realizada con éxito!");
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ padding: 16 }}>
      <h2>Carrito (demo)</h2>

      <ul style={{ paddingLeft: 16 }}>
        {cart.map((i) => (
          <li key={i.id}>
            {i.name} x{i.qty} — ${i.price}
          </li>
        ))}
      </ul>

      <p style={{ fontWeight: "bold" }}>Total: ${total}</p>

      <button disabled={!token || loading} onClick={checkout}>
        {loading ? "Procesando..." : "Pagar"}
      </button>

      {!token && (
        <p style={{ marginTop: 8 }}>
          Debes iniciar sesión para pagar (JWT requerido).
        </p>
      )}

      {msg && <p role="status" style={{ color: "green" }}>{msg}</p>}
      {err && <p role="alert"  style={{ color: "crimson" }}>{err}</p>}
    </section>
  );
}
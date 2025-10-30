import { useEffect, useState } from "react";

export default function Home() {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const base = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${base}/api/pizzas`);
        const data = await res.json();
        setPizzas(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p style={{ padding: 16 }}>Cargando pizzas…</p>;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f8f8f8", // fondo general gris claro
        padding: "40px 16px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#222",
          marginBottom: 32,
          fontSize: 28,
        }}
      >
        Pizzería Mamma Mía
      </h1>

      <div
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        {pizzas.map((p) => {
          const name = p.name || p.nombre || "sin nombre";
          const price = p.price ?? p.precio ?? 0;
          const ingredients = p.ingredients || p.ingredientes || [];
          const img = p.img;

          return (
            <article
              key={p.id}
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: 12,
                overflow: "hidden",
                background: "#fff", // blanco solo dentro de la card
                boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
                position: "relative",
                transition: "transform .2s ease",
              }}
            >
              {img && (
                <img
                  src={img}
                  alt={name}
                  style={{
                    width: "100%",
                    height: 200,
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}

              <div style={{ padding: 16 }}>
                <h3
                  style={{
                    margin: "0 0 6px 0",
                    textTransform: "capitalize",
                    color: "#111",
                    fontSize: 18,
                  }}
                >
                  {name}
                </h3>
                <p style={{ margin: 0, fontWeight: 700, color: "#333" }}>
                  ${price}
                </p>
                {Array.isArray(ingredients) && ingredients.length > 0 && (
                  <p
                    style={{
                      opacity: 0.8,
                      fontSize: 14,
                      color: "#555",
                      marginTop: 4,
                    }}
                  >
                    {ingredients.join(", ")}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
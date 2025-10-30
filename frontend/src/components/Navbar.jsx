import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Navbar() {
  const { token, logout } = useUser();
  const nav = useNavigate();

  return (
    <nav
      style={{
        display: "flex",
        gap: 12,
        padding: "12px 16px",
        borderBottom: "1px solid #eee",
        alignItems: "center",
        background: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <Link to="/">🏠 Home</Link>
      <Link to="/cart">🛒 Carrito</Link>

      {token ? (
        <>
          <Link to="/profile">👤 Perfil</Link>
          <button
            onClick={() => {
              logout();
              nav("/");
            }}
            style={{
              background: "none",
              border: "none",
              color: "crimson",
              cursor: "pointer",
            }}
          >
            Cerrar sesión
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Iniciar sesión</Link>
          <Link to="/register">Registrarse</Link>
        </>
      )}
    </nav>
  );
}
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import PrivateRoute from "./routes/PrivateRoute";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Página principal */}
        <Route path="/" element={<Home />} />

        {/* Autenticación */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Perfil protegido */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        {/* Carrito (checkout con JWT) */}
        <Route path="/cart" element={<Cart />} />

        {/* 404 */}
        <Route
          path="*"
          element={<h2 style={{ padding: 16 }}>404 – Página no encontrada</h2>}
        />
      </Routes>
    </>
  );
}
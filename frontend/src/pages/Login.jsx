import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Login() {
  const { login } = useUser();
  const [email, setEmail] = useState("test@test.com");
  const [password, setPassword] = useState("123123");
  const [error, setError] = useState(null);
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      nav("/profile");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section style={{padding:16}}>
      <h2>Ingresar</h2>
      <form onSubmit={onSubmit} style={{display:"grid",gap:8,maxWidth:320}}>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <button type="submit">Entrar</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <p>¿No tienes cuenta? <Link to="/register">Crear cuenta</Link></p>
    </section>
  );
}
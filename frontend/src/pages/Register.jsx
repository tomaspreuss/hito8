import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Register() {
  const { register } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await register(email, password);
      nav("/profile");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section style={{padding:16}}>
      <h2>Crear cuenta</h2>
      <form onSubmit={onSubmit} style={{display:"grid",gap:8,maxWidth:320}}>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <button type="submit">Registrarme</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Ingresar</Link></p>
    </section>
  );
}
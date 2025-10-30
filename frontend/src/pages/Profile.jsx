import { useEffect } from "react";
import { useUser } from "../context/UserContext";

export default function Profile() {
  const { email, user, getProfile, logout } = useUser();

  useEffect(() => { getProfile().catch(()=>{}); }, []);

  return (
    <section style={{padding:16}}>
      <h2>Mi Perfil</h2>
      <p>Email: {user?.email || email}</p>
      <button onClick={logout}>Cerrar sesión</button>
    </section>
  );
}
import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export function UserProvider({ children }) {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // cuando se abre la app, revisa si ya hay token guardado
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedEmail = localStorage.getItem("email");
    if (savedToken && savedEmail) {
      setToken(savedToken);
      setEmail(savedEmail);
    }
    setLoading(false);
  }, []);

  // función base para hacer peticiones al backend
  const api = async (path, options = {}) => {
    const base = import.meta.env.VITE_API_URL || "http://localhost:5000";
    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`${base}${path}`, { ...options, headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "Error");
    return data;
  };

  const login = async (emailArg, password) => {
    const data = await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: emailArg, password }),
    });
    setToken(data.token);
    setEmail(data.email);
    localStorage.setItem("token", data.token);
    localStorage.setItem("email", data.email);
    return data;
  };

  const register = async (emailArg, password) => {
    const data = await api("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email: emailArg, password }),
    });
    setToken(data.token);
    setEmail(data.email);
    localStorage.setItem("token", data.token);
    localStorage.setItem("email", data.email);
    return data;
  };

  const logout = () => {
    setToken(null);
    setEmail(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("email");
  };

  const getProfile = async () => {
    const data = await api("/api/auth/me");
    setUser(data);
    return data;
  };

  return (
    <UserContext.Provider
      value={{ token, email, user, loading, login, register, logout, getProfile }}
    >
      {children}
    </UserContext.Provider>
  );
}
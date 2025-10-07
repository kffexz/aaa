import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

export default function LoginPage() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    if (user && pass) {
      nav("/tema");
    }
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Usuário"
        />
        <input
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Senha"
          type="password"
        />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

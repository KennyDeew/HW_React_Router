import { useState } from "react";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../store/store";
import { login } from "../store/userSlice";
import { findUser } from "../storage/userStorage";
import { Link, useNavigate } from "react-router-dom";
import Button from '@mui/material/Button';

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const user = findUser(email, password);

    if (!user) {
      alert("Неверный email или пароль");
      return;
    }

    dispatch(login({ name: user.name, email: user.email }));
    navigate("/");
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <Button variant="contained" color="primary">Войти</Button>
      </form>

      <p style={{ marginTop: 10 }}>
        Нет аккаунта? <Link to="/register">Создать</Link>
      </p>
    </div>
  );
}
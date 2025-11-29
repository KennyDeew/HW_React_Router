import { useState } from "react";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../store/store";
import { login } from "../store/userSlice";
import { saveUser, findUserByEmail } from "../storage/userStorage";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Заполните все поля");
      return;
    }

    if (password !== confirm) {
      alert("Пароли не совпадают");
      return;
    }

    if (findUserByEmail(email)) {
      alert("Пользователь с таким email уже существует");
      return;
    }

    // сохраняем пользователя в localStorage
    saveUser({ name, email, password });

    // авторизуем
    dispatch(login({ name, email }));
    navigate("/");
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Register</h2>
      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input type="text" placeholder="Ваше имя"
          value={name} onChange={e => setName(e.target.value)} />

        <input type="email" placeholder="Email"
          value={email} onChange={e => setEmail(e.target.value)} />

        <input type="password" placeholder="Пароль"
          value={password} onChange={e => setPassword(e.target.value)} />

        <input type="password" placeholder="Повторите пароль"
          value={confirm} onChange={e => setConfirm(e.target.value)} />

        <button type="submit">Создать аккаунт</button>
      </form>

      <p style={{ marginTop: 10 }}>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </div>
  );
}
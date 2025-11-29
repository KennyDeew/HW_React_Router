import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { logout } from "../store/userSlice";
import { useNavigate, Link } from "react-router-dom";
import Button from '@mui/material/Button';

export default function HomePage() {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", textAlign: "center" }}>
      <h1>Главная страница</h1>

      {user.isAuth ? (
        <>
          <h2>Привет, {user.name}!</h2>
          <p>Ваш email: {user.email}</p>

          <button onClick={handleLogout} style={{ marginTop: 20 }}>
            Выйти
          </button>
        </>
      ) : (
        <>
          <p>Вы не авторизованы.</p>

          <Link to="/login">
            <Button variant="contained" color="primary">Войти</Button>
          </Link>

          <br /><br />

          <Link to="/register">
            <Button variant="contained" color="primary">Создать аккаунт</Button>
          </Link>
        </>
      )}
    </div>
  );
}
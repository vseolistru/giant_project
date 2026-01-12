// src/components/auth/Login.tsx
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from "@/src/store";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login, userId } = useAuthStore(); // ← получаем метод login

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Введите почту и пароль");
      return;
    }

    // 💡 В реальном проекте — запрос к бэкенду
    // Пока делаем "успешный вход" с фейковыми данными
    login("user-123", "customer"); // ← сохраняем в Zustand
    console.log(userId)
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">АВТОРИЗАЦИЯ</h2>

      {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Почта
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="example@email.com"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Пароль
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition-colors"
        >
          Войти
        </button>
      </form>

      <div className="mt-4 text-center">
        <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
          Забыли пароль?
        </a>
      </div>
    </div>
  );
};

export default Login;
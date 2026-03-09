import { useState } from "react";
import api from "../api/api";
import { saveAuth } from "../auth/auth";
import { showToast } from "../utils/toast";
import "./css/Login.css";

type Props = {
  onSuccess: () => void;
  onRegister: () => void;
};

export default function Login({ onSuccess, onRegister }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const login = async () => {
    if (!email.trim() || !password.trim()) {
      showToast("Please fill all fields", "warning");
      return;
    }

    setIsLoading(true);
    try {
      const form = new URLSearchParams();
      form.append("username", email);
      form.append("password", password);

      const res = await api.post("/auth/login", form, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      saveAuth(res.data);
      showToast("Login successful!", "success");
      onSuccess();
    } catch (err: any) {
      showToast(
        err.response?.data?.detail || "Invalid email or password",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      login();
    }
  };

  return (
    <div className="auth-card card">
      <h2>Login</h2>

      <input
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={isLoading}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={isLoading}
      />

      <button onClick={login} disabled={isLoading}>
        {isLoading ? "Logging in..." : "Login"}
      </button>

      <p className="switch">
        No account? <span className="link" onClick={onRegister}>
          Register
        </span>
      </p>
    </div>
  );
}

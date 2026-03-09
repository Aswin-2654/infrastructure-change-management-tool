import { useState } from "react";
import api from "../api/api";
import { showToast } from "../utils/toast";
import "./css/Register.css";

export default function Register({
  onDone,
}: {
  onDone: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("REQUESTER");
  const [isLoading, setIsLoading] = useState(false);

  const register = async () => {
    if (!email.trim() || !password.trim()) {
      showToast("Please fill all fields", "warning");
      return;
    }

    if (password.length < 6) {
      showToast("Password must be at least 6 characters", "warning");
      return;
    }

    setIsLoading(true);
    try {
      await api.post("/auth/signup", {
        email,
        password,
        role,
      });

      showToast("Registration successful! Please login.", "success");
      onDone();
    } catch (error: any) {
      showToast(
        error.response?.data?.detail || "Registration failed. Try another email.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-card card">
      <h2>Create Account</h2>

      <input
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password (min 6 characters)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="REQUESTER">Requester</option>
        <option value="APPROVER">Approver</option>
      </select>

      <button onClick={register} disabled={isLoading}>
        {isLoading ? "Creating Account..." : "Register"}
      </button>

      <p className="switch">
        Already have an account?{" "}
        <span className="link" onClick={onDone}>
          Login
        </span>
      </p>
    </div>
  );
}

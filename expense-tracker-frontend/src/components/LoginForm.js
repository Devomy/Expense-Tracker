import { useState } from "react";
import { login, register } from "../api/api";
import "./LoginForm.css";

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isRegister) {
        await register(username, password);
        alert("Registration successful! Please log in.");
        setIsRegister(false);
      } else {
        const token = await login(username, password);
        onLogin(token);
      }
    } catch {
      setError("Invalid credentials or server error");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>{isRegister ? "Register" : "Login"}</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="primary-btn">
          {isRegister ? "Register" : "Login"}
        </button>

        <p className="toggle-text">
          {isRegister ? "Already have an account?" : "Need an account?"}
          <span onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? " Login" : " Register"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default LoginForm;

import { useState } from "react";
import { login, register } from "../api/api";

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await register(username, password);
        setMessage("Registration successful. You can log in now.");
        setIsRegister(false);
      } else {
        const token = await login(username, password);
        setMessage("Login successful.");
        onLogin(token);
      }
    } catch (err) {
      setMessage("Error: " + (err.response?.data || "Something went wrong"));
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>{isRegister ? "Register" : "Login"}</h2>
      <form onSubmit={handleSubmit}>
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
        <button type="submit">{isRegister ? "Register" : "Login"}</button>
      </form>
      <p>{message}</p>
      <button onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? "Go to Login" : "Create Account"}
      </button>
    </div>
  );
}

export default LoginForm;

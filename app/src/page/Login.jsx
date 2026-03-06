import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api";
import "./Login.css";

function Login() {
  const [mode, setMode] = useState("login"); 
  const navigate = useNavigate();

  
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");


  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await loginUser(loginEmail, loginPassword);
      localStorage.setItem("userId", response);
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await registerUser(regName, regEmail, regPassword);
      localStorage.setItem("userId", user.userId);
      alert("Account created! You can now log in.");
      setMode("login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login">
        <h2>{mode === "login" ? "Login" : "Register"}</h2>

      
        <div style={{ display: "flex", marginBottom: "16px", gap: "8px" }}>
          <button
            type="button"
            onClick={() => { setMode("login"); setError(""); }}
            style={{ flex: 1, fontWeight: mode === "login" ? "bold" : "normal" }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => { setMode("register"); setError(""); }}
            style={{ flex: 1, fontWeight: mode === "register" ? "bold" : "normal" }}
          >
            Register
          </button>
        </div>

      
        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}


        {mode === "login" && (
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email</label><br />
              <input
                type="email"
                placeholder="Enter email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>Password</label><br />
              <input
                type="password"
                placeholder="Enter password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        )}

       
        {mode === "register" && (
          <form onSubmit={handleRegister}>
            <div className="input-group">
              <label>Name</label><br />
              <input
                type="text"
                placeholder="Enter your name"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>Email</label><br />
              <input
                type="email"
                placeholder="Enter email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>Password</label><br />
              <input
                type="password"
                placeholder="Min 8 chars, 1 upper, 1 lower, 1 number, 1 special"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}

export default Login;
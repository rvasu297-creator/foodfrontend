
import { useState } from "react";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff
} from "react-icons/fi";
import { MdRestaurant } from "react-icons/md";
import "./Login.css";

function Login({ onLogin, onSwitch }) {
  const [success, setSuccess] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("user");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const loginURL =
      role === "admin"
        ? "https://foodbackend-893i.onrender.com/api/admin-login/"
        : "https://foodbackend-893i.onrender.com/api/user-login/";

    try {
      const response = await fetch(loginURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        }, 
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid email or password");
        return;
      }

      localStorage.setItem(
        "accessToken",
        data.tokens.access
      );

      localStorage.setItem(
        "refreshToken",
        data.tokens.refresh
      );

      localStorage.setItem("role", data.role);
      localStorage.setItem("username", data.username);

      setSuccess(true);

      setTimeout(() => {
        onLogin?.(data.role, data);
      }, 1000);

    } catch (err) {
      setError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-card">

        <div className="auth-banner">
          <span className="circle c1"></span>
          <span className="circle c2"></span>
          <span className="circle c3"></span>
        </div>

        <div className="auth-icon-wrap">
          <MdRestaurant />
        </div>

        <div className="auth-body">

          <h3>Welcome Back</h3>
          <p className="auth-sub">
            Login to continue ordering
          </p>

          <div className="auth-role-selection">

            <button
              type="button"
              className={role === "user" ? "selected" : ""}
              onClick={() => {
                setRole("user");
                setError("");
              }}
            >
              User
            </button>

            <button
              type="button"
              className={role === "admin" ? "selected" : ""}
              onClick={() => {
                setRole("admin");
                setError("");
              }}
            >
              Admin
            </button>

          </div>

          {success && (
            <p className="auth-success">
              Login successful!
            </p>
          )}

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>

            <label className="auth-label">
              Email
            </label>

            <div className="auth-field">
              <FiMail className="auth-icon" />

              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label className="auth-label">
              Password
            </label>

            <div className="auth-field">
              <FiLock className="auth-icon" />

              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="auth-eye"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <button
              className="auth-button"
              type="submit"
              disabled={loading || success}
            >
              {loading
                ? "Logging in..."
                : `Login as ${role === "admin" ? "Admin" : "User"}`}
            </button>

          </form>

          {role === "user" && onSwitch && (
            <p className="auth-switch">
              New user?{" "}
              <span onClick={onSwitch}>
                Sign up here
              </span>
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

export default Login;

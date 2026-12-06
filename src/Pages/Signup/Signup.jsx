
import { useState } from "react";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff
} from "react-icons/fi";
import { RiLeafFill } from "react-icons/ri";
import "./Signup.css";

function Signup({ onSwitch, onSignup }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [success, setSuccess] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://foodbackend-893i.onrender.com/api/signup/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: name,
            email: email,
            password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (data.email) {
          setError("This email is already registered or invalid.");
        } else if (data.username) {
          setError("This username is already taken.");
        } else if (data.password) {
          setError(data.password[0]);
        } else {
          setError(
            data.message || "Signup failed. Please try again."
          );
        }
        return;
      }

      setSuccess(true);

      setTimeout(() => {
        onSignup?.();
      }, 1500);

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
          <RiLeafFill />
        </div>

        <div className="auth-body">

          <h3>Create Account</h3>

          <p className="auth-sub">
            Sign up to start ordering
          </p>

          {success && (
            <p className="auth-success">
              Account created successfully!
            </p>
          )}

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>

            <label className="auth-label">
              Name
            </label>

            <div className="auth-field">
              <FiUser className="auth-icon" />

              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
                minLength={8}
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
              {loading ? "Creating account..." : "Create account"}
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <span onClick={onSwitch}>
              Login here
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;

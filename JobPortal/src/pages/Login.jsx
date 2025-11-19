import { useState } from "react";
import "../styles/Auth.css";

import { useNavigate } from "react-router-dom";
import { login } from "../services/apis/index";
import { useDispatch } from "react-redux";
import { setUser } from "../store/user";
import { toast } from "react-toastify";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    login(form)
    .then((res) => {
      if (res.error) {
        toast.error(res.error);
        return;
      }

      toast.success(res.message || "Login successful");
      dispatch(setUser(res.data.user));
      navigate("/dashboard");
    })
    .catch(() => {
      toast.error("Login failed");
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="auth-input"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="auth-input"
          onChange={handleChange}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-footer">
          Don’t have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;

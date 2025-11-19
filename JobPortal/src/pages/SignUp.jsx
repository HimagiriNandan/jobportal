import { useState } from "react";
import "../styles/Auth.css";
import { signup } from "../services/apis/index";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../store/user";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    location: "",
    password: "",
    confirmPassword: ""
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    signup(form)
      .then((res) => {
        if (res.error) {
          toast.error(res.error);
          return;
        }
        toast.success(res.message || "Signup successful");
        dispatch(setUser(res.data.user));
        navigate("/questions");
      })
      .catch(() => {
        toast.error("Signup failed");
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="auth-input"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="auth-input"
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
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

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="auth-input"
          onChange={handleChange}
        />

        <button className="auth-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="auth-footer">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;

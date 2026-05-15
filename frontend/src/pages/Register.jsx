import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../styles/Auth.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setMsg("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8080/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password
        }
      );

      setMsg(res.data);

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setMsg("Registration failed");
    }
  };

  return (
    <div className="auth-page">

      <form className="auth-box" onSubmit={handleSubmit}>

        <h1>Create Account</h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
          required
        />

        <button type="submit">
          Register
        </button>

        <p className="msg">{msg}</p>

        <p className="switch-link">
          Already have account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </form>

    </div>
  );
}

export default Register;
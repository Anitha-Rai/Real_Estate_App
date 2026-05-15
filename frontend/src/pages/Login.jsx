import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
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

    try {
      const res = await axios.post(
        "http://localhost:8080/auth/login",
        form
      );

      const data = res.data;

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("name", data.name);
      localStorage.setItem("userId", String(data.id));

      setMsg("Login Successful");

      setTimeout(() => {
        if (data.role === "ADMIN") {
          navigate("/admin/dashboard");
        } else {
          navigate("/dashboard");
        }
      }, 1000);

    } catch (err) {
      setMsg("Invalid Email or Password");
    }
  };

  return (
    <div className="auth-page">

      <form className="auth-box" onSubmit={handleSubmit}>

        <h1>Welcome Back</h1>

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

        <button type="submit">
          Login
        </button>

        <p className="msg">{msg}</p>

        <div className="auth-switch">
          <p className="switch-link">If you don't have an account</p>
          <Link to="/register" className="auth-secondary-btn">
            Register
          </Link>
        </div>

      </form>

    </div>
  );
}

export default Login;

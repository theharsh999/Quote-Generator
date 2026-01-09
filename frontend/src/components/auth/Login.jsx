import "./Auth.css";
import { useContext, useState } from "react";
import API from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        username,
        password
      });

      login(res.data.token, res.data.role);
      navigate("/"); // 👈 VERY IMPORTANT

    } catch (err) {
      alert("Invalid username or password");
    }
  };

  return (
    <>
      <h2 className="auth-title">Login</h2>

      <input
        className="auth-input"
        placeholder="Username"
        onChange={e => setUsername(e.target.value)}
      />

      <input
        className="auth-input"
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />

      <button className="auth-btn" onClick={handleLogin}>
        Login
      </button>
    </>
  );
};

export default Login;

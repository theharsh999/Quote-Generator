import "./Auth.css";
import { useState } from "react";
import API from "../../api/axios";

const Signup = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "reader"
  });

  const signup = async () => {
    await API.post("/auth/signup", form);
    alert("Signup successful");
  };

  return (
    <>
      <h2 className="auth-title">Signup</h2>

      <input className="auth-input" placeholder="Username"
        onChange={e => setForm({ ...form, username: e.target.value })} />

      <input className="auth-input" type="password" placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <select className="auth-input"
        onChange={e => setForm({ ...form, role: e.target.value })}>
        <option value="reader">Reader</option>
        <option value="writer">Writer</option>
      </select>

      <button className="auth-btn" onClick={signup}>Signup</button>
    </>
  );
};

export default Signup;

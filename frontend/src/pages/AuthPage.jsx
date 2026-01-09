import "./AuthPage.css";
import { useState } from "react";
import Login from "../components/auth/Login";
import Signup from "../components/auth/Signup";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-page">
      <div className="auth-card">
        {isLogin ? <Login /> : <Signup />}
        <button
          className="toggle-btn"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "New user? Signup" : "Already have account? Login"}
        </button>
      </div>
    </div>
  );
};

export default AuthPage;

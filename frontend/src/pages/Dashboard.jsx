import "./Dashboard.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import QuotesList from "../components/quotes/QuotesList";
import AddQuote from "../components/quotes/AddQuote";

const Dashboard = () => {
  const { role, logout } = useContext(AuthContext);

  return (
    <div className="dashboard">
      <button className="logout-btn" onClick={logout}>Logout</button>
      <QuotesList />
      {role === "writer" && <AddQuote />}
    </div>
  );
};

export default Dashboard;

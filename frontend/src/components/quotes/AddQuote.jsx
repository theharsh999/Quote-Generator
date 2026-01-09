import "./AddQuote.css";
import { useContext, useState } from "react";
import API from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";

const AddQuote = () => {
  const { token, role } = useContext(AuthContext);

  const [showForm, setShowForm] = useState(false);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("health");

  if (role !== "writer") return null;

  const addQuote = async () => {
    try {
      await API.post(
        "/quotes",
        {
          text,
          category,
          author: "User"
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Quote added successfully ✅");

      // reset
      setText("");
      setCategory("health");
      setShowForm(false);
    } catch (err) {
      console.error(err);
      alert("Add Quote failed ❌");
    }
  };

  return (
    <div className="add-quote-container">
      {!showForm ? (
        <button
          className="add-quote-btn"
          onClick={() => setShowForm(true)}
        >
          Add Quote
        </button>
      ) : (
        <div className="quote-form">
          <textarea
            className="quote-input"
            placeholder="Write your quote..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <select
            className="quote-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="health">Health</option>
            <option value="sad">Sad</option>
            <option value="romantic">Romantic</option>
            <option value="comedy">Comedy</option>
            <option value="motivational">Motivational</option>
          </select>

          <div className="form-actions">
            <button className="save-btn" onClick={addQuote}>
              Save Quote
            </button>
            <button
              className="cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddQuote;

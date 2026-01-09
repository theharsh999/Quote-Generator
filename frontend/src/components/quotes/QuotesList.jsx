import "./QuotesList.css";
import { useEffect, useState } from "react";
import API from "../../api/axios";
import CategoryFilter from "./CategoryFilter";

const QuotesList = () => {
  const [quotes, setQuotes] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    API.get(`/quotes?category=${category}`)
      .then(res => setQuotes(res.data));
  }, [category]);

  return (
    <>
      <CategoryFilter setCategory={setCategory} />

      {quotes.map(q => (
        <div className="quote-card" key={q._id}>
          <div className="quote-text">{q.text}</div>
          <div className="quote-author">— {q.author}</div>
        </div>
      ))}
    </>
  );
};

export default QuotesList;

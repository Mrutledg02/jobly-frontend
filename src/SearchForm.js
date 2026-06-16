import { useState } from "react";

function SearchForm({ search }) {
  const [term, setTerm] = useState("");

  function handleChange(evt) {
    setTerm(evt.target.value);
  }

  function handleSubmit(evt) {
    evt.preventDefault();
    search(term.trim());
  }

  return (
    <form className="SearchForm" onSubmit={handleSubmit}>
      <input
        name="term"
        value={term}
        onChange={handleChange}
        placeholder="Enter search term..."
      />
      <button>Submit</button>
    </form>
  );
}

export default SearchForm;
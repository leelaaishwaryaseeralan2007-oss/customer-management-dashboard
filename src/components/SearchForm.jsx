import { useContext } from "react";
import { CustomerContext } from "../context/CustomerContext";

function SearchForm() {
  const { searchTerm, setSearchTerm } = useContext(CustomerContext);

  return (
    <div className="search-form">
      <h2>Search Customer</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchForm;
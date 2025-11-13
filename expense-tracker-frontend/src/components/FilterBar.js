import { useState } from "react";

function FilterBar({ onSearch, onFilter, onShowAll }) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = () => {
    if (keyword.trim()) onSearch(keyword);
  };

  const handleFilter = () => {
    if (category.trim()) onFilter(category);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by description..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button onClick={handleSearch}>Search</button>
      <input
        type="text"
        placeholder="Filter by category..."
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ marginLeft: "20px", marginRight: "10px" }}
      />
      <button onClick={handleFilter}>Filter</button>
    </div>
  );
}

export default FilterBar;

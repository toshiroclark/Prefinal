import React from "react";

const Filter = ({ setFilter, products = [] }) => {
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="filter">
      <select onChange={(e) => setFilter(e.target.value)}>
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;

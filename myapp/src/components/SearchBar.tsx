import React from "react";

interface SearchBarProps {
  searchTerm: string;
  onSearch: (term: string) => void;
  onFilter: (category: string) => void;
  data:string[];
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearch, onFilter,data }) => {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search By products Name..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        style={{ padding: "0.5rem", flex: 1 }}
      />
      <select onChange={(e) => onFilter(e.target.value)} style={{ padding: "0.5rem" }}>
        {/* <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Footwear">Footwear</option>
        <option value="Clothing">Clothing</option> */}
        {data.map((category,index)=>(
            <>
        {index===0 &&<option value="">All Categories</option>}
        <option key={index} value={category}>{category}</option>
        </>

        ))}
      </select>
    </div>
  );
};

export default SearchBar;

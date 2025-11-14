import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { ProductType } from "../types/productTypes";
import { productsdata } from "../data/products";

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const filteredProducts = productsdata?.filter((product: ProductType) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory ? product.category === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

    const array:string[]=["Electronics","Footwear","Clothing"]

  return (
    <div style={{ padding: "2rem", background: "#f9f9f9", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center" }}>🛍️ Product Dashboard</h1>

    <SearchBar
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
        onFilter={setFilterCategory}
        data={array}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
        }}
      >
        
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Products;

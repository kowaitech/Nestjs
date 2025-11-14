import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { dummydata } from "../types/productTypes";

const MoreProducts: React.FC = () => {
  const [products, setProducts] = useState<dummydata[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");


  useEffect(() => {
    fetch("https://dummyjson.com/products") 
      .then((res) => res.json())
      .then((data: dummydata) => setProducts(data.products))
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  const filteredProducts = products?.filter((product: dummydata) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory ? product.category === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

  const categoryArray = products.reduce((acc, item) => {
  if (!acc.includes(item.category)) {
    acc.push(item.category);
  }
  return acc;
}, []);

// console.log(categoryArray , "Category Array");

  return (
    <div style={{ padding: "2rem", background: "#f9f9f9", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center" }}> High Sale Products</h1>

    <SearchBar
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
        onFilter={setFilterCategory}
        data={categoryArray}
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

export default MoreProducts;

import React from "react";
import { ProductType } from "../types/productTypes";

interface ProductCardProps {
  product: ProductType;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {

    console.log(product)
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        textAlign: "center",
        background: "#fff",
      }}
    >
      <img src={product.image} alt={product.name} width="120" height="120" />
      <h3>{product.name ? product.name :product.title}</h3>
      <p>Category: {product.category}</p>
      <strong>₹{product.price}</strong>
    </div>
  );
};

export default ProductCard;

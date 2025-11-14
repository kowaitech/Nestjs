import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div style={{ textAlign: "center", padding: "3rem" }}>
      <h1>Welcome to the Product Dashboard 🛍️</h1>
      <p>Click below to view our product listings.</p>
      <Link
        to="more"
        style={{
          padding: "0.7rem 1.5rem",
          background: "green",
          color: "white",
          borderRadius: "5px",
          textDecoration: "none",
        }}
      >
        Explore High Sale Products
      </Link>
    </div>
  );
};

export default Home;

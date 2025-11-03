import React from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails({ products }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <h2>Product not found</h2>
        <Link to="/" style={{ color: "#007bff", textDecoration: "none" }}>
          ⬅ Back to Product List
        </Link>
      </div>
    );
  }

  return (
    <div className="details-page" style={{ textAlign: "center" }}>
      <img
        src={product.image ? product.image : "/images/smarphone.jpg"}
        alt={product.name}
        style={{
          width: "200px",
          height: "200px",
          objectFit: "cover",
          borderRadius: "12px",
          marginBottom: "1rem",
        }}
      />
      <h2>{product.name}</h2>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <p><strong>Specification:</strong> {product.specification}</p>
      <p><strong>Rating:</strong> ⭐ {product.rating}</p>
      <p><strong>Price:</strong> ₱{product.price.toLocaleString()}</p>
      <p><strong>Quantity:</strong> {product.quantity}</p>
      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          padding: "0.5rem 1rem",
          background: "#4caf50",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Back to Products
      </Link>
    </div>
  );
}

export default ProductDetails;

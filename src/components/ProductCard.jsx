import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product, onQuantityChange }) => {
  const subtotal = product.price * product.quantity;

  return (
    <div
      className={`product-card ${product.quantity < 5 ? "low-stock" : ""}`}
    >
      <img
        src={product.image ? product.image : "/images/default.jpg"}
        alt={product.name}
        style={{
          width: "120px",
          height: "120px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />
      <h4>{product.name}</h4>
      <p>₱{product.price.toLocaleString()}</p>
      <p>Qty: {product.quantity}</p>
      <p>Subtotal: ₱{subtotal.toLocaleString()}</p>
      <div className="actions">
        <button onClick={() => onQuantityChange(product.id, +1)}>ADD</button>
        <button onClick={() => onQuantityChange(product.id, -1)}>REMOVE</button>
      </div>
      <Link to={`/product/${product.id}`} className="view-btn">
        View Details
      </Link>
    </div>
  );
};

export default ProductCard;

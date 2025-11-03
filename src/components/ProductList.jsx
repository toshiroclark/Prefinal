import React, { useState } from "react";
import ProductCard from "./ProductCard";
import AddProductForm from "./AddProductForm";
import Filter from "./Filter";

const ProductList = ({ products, setProducts }) => {
  const [filter, setFilter] = useState("All");

  const handleAddProduct = (newProduct) => {
    setProducts([...products, { id: products.length + 1, ...newProduct }]);
  };

  const handleQuantityChange = (id, change) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + change) } : p
      )
    );
  };

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  const total = filteredProducts.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  return (
    <div className="container">
      <div className="product-section">
        <div className="top-bar">
          <Filter setFilter={setFilter} products={products} />
          <h3 className="total">Total: ₱{total.toLocaleString()}</h3>
        </div>

        <div className="product-list">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuantityChange={handleQuantityChange}
            />
          ))}
        </div>

      </div>

      <div className="add-section">
        <AddProductForm onAddProduct={handleAddProduct} />
      </div>
    </div>
  );
};

export default ProductList;

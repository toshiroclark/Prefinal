import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";

const App = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      image: "/images/laptop.jpg",
      name: "Laptop",
      category: "Electronics",
      description: "A fast and lightweight laptop.",
      specification: "Intel i5, 8GB RAM",
      rating: 4.5,
      price: 30000,
      quantity: 3,
    },
    {
      id: 2,
      image: "/images/headphones.jpg",
      name: "Headphones",
      category: "Accessories",
      description: "Noise-cancelling headphones.",
      specification: "Bluetooth 5.0",
      rating: 4.8,
      price: 2500,
      quantity: 6,
    },
    {
      id: 3,
      image: "/images/smartphone.jpg",
      name: "Smartphone",
      category: "Electronics",
      description: "Mid-range phone with good battery.",
      specification: "64GB Storage, 5000mAh",
      rating: 4.2,
      price: 12000,
      quantity: 10,
    },
  ]);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<ProductList products={products} setProducts={setProducts} />}
        />
        <Route
          path="/product/:id"
          element={<ProductDetails products={products} />}
        />
      </Routes>
    </Router>
  );
};

export default App;

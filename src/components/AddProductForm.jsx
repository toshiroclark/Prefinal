import React, { useState } from "react";

const AddProductForm = ({ onAddProduct }) => {
  const [form, setForm] = useState({
    image: "",
    name: "",
    category: "",
    description: "",
    specification: "",
    rating: "",
    price: "",
    quantity: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields except image
    const requiredFields = { ...form };
    delete requiredFields.image;

    if (Object.values(requiredFields).some((f) => f === "")) {
      alert("Please fill in all fields except image.");
      return;
    }

    // ✅ Add default or formatted image path
    const imagePath = form.image
      ? form.image.startsWith("/images/")
        ? form.image
        : `/images/${form.image}`
      : "/images/default.jpg";

    onAddProduct({
      ...form,
      image: imagePath,
      price: +form.price,
      quantity: +form.quantity,
    });

    // Reset form
    setForm({
      image: "",
      name: "",
      category: "",
      description: "",
      specification: "",
      rating: "",
      price: "",
      quantity: "",
    });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>Add Product</h3>
      {Object.keys(form).map((key) => (
        <input
          key={key}
          type={key === "price" || key === "quantity" ? "number" : "text"}
          name={key}
          placeholder={
            key === "image"
              ? "Image (Optional)"
              : key.charAt(0).toUpperCase() + key.slice(1)
          }
          value={form[key]}
          onChange={handleChange}
        />
      ))}
      <button type="submit">Add</button>
    </form>
  );
};

export default AddProductForm;

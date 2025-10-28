import React, { useState } from "react";
import { addProduct } from "../../API/Product/Product";

const ProductForm = () => {
  const { data, loading, error, callApi } = addProduct();

  const [form, setForm] = useState({
    name: "",
    description: "",
    color: "",
    size: "",
    price: "",
    quantity: "",
  });

  const [fileField, setFileField] = useState<File | null>(null);

  // handle text input fields
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // handle file input
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileField(e.target.files[0]);
    }
  };

  // handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // prevent page reload

    if (!form.name || !form.description || !fileField) {
      alert("Please fill all fields and select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("color", form.color);
    formData.append("size", form.size);
    formData.append("price", form.price);
    formData.append("quantity", form.quantity);
    formData.append("image", fileField);

    await callApi(formData);

    // Reset form after success
    setForm({
      name: "",
      description: "",
      color: "",
      size: "",
      price: "",
      quantity: "",
    });
    setFileField(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center items-center flex-col gap-3 py-10"
    >
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        className="w-96 h-12 border border-gray-400 p-3 mt-2 rounded-md"
        placeholder="Name"
      />
      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        className="w-96 h-12 border border-gray-400 p-3 mt-2 rounded-md"
        placeholder="Description"
      />
      <input
        name="color"
        value={form.color}
        onChange={handleChange}
        className="w-96 h-12 border border-gray-400 p-3 mt-2 rounded-md"
        placeholder="Color"
      />
      <input
        name="size"
        value={form.size}
        onChange={handleChange}
        className="w-96 h-12 border border-gray-400 p-3 mt-2 rounded-md"
        placeholder="Size"
      />
      <input
        name="price"
        value={form.price}
        onChange={handleChange}
        className="w-96 h-12 border border-gray-400 p-3 mt-2 rounded-md"
        placeholder="Price"
        type="number"
      />
      <input
        name="quantity"
        value={form.quantity}
        onChange={handleChange}
        className="w-96 h-12 border border-gray-400 p-3 mt-2 rounded-md"
        placeholder="Quantity"
        type="number"
      />
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="w-96 h-12 border border-gray-400 p-3 mt-2 rounded-md"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-96 h-12 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex justify-center items-center mt-4"
      >
        {loading ? "Adding Product..." : "Add Product"}
      </button>

      {error && <p className="text-red-600">❌ Error: {String(error)}</p>}
      {data && <p className="text-green-600">✅ Product added successfully!</p>}
    </form>
  );
};

export default ProductForm;

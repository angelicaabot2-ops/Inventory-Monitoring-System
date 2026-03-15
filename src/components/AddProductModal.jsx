import { useState } from "react";

const categories = [
  "Food",
  "Beverage",
  "Canned Goods",
  "Snacks",
  "Household",
  "Personal Care",
];

function AddProductModal({ setShow, onAdd }) {

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: ""
  });

  const handlePriceChange = (e) => {

    let value = e.target.value.replace(/[^\d.]/g, "");

    if (value.includes(".")) {
      const parts = value.split(".");
      parts[1] = parts[1].slice(0,2);
      value = parts.join(".");
    }

    setForm({
      ...form,
      price: value
    });
  };

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    onAdd({
      ...form,
      price: parseFloat(form.price).toFixed(2),
      quantity: Number(form.quantity)
    });

    setShow(false);
  };

  return (

    <div className="fixed z-50 inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[500px] rounded-xl p-6">

        <h3 className="text-lg font-semibold mb-5">
          Add Product
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-sm text-gray-600">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter product name"
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mt-1"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Category
            </label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg mt-1"
              required
            >
              <option value="">Select Category</option>

              {categories.map((cat, index) => (
                <option key={index}>
                  {cat}
                </option>
              ))}

            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Price
            </label>

            <div className="relative mt-1">

              <input
                type="text"
                name="price"
                value={form.price}
                onChange={handlePriceChange}
                placeholder="0.00"
                className="w-full border pl-7 pr-3 py-2 rounded-lg"
                inputMode="decimal"
                required
              />

            </div>

          </div>

          <div>
            <label className="text-sm text-gray-600">
              Stock Quantity
            </label>

            <input
              type="number"
              name="quantity"
              min="0"
              value={form.quantity}
              onChange={handleChange}
              placeholder="Enter quantity"
              className="w-full border px-3 py-2 rounded-lg mt-1"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">

            <button
              type="button"
              onClick={() => setShow(false)}
              className="border px-4 py-2 rounded-lg bg-gray-50 shadow"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#4C1D95] text-white px-4 py-2 rounded-lg"
            >
              Add Product
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default AddProductModal;
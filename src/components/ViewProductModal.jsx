const categories = [
  "Food",
  "Beverage",
  "Canned Goods",
  "Snacks",
  "Household",
  "Personal Care",
];

function ViewProductModal({ product, setShow }) {

  return (

    <div className="fixed z-50 inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[500px] rounded-xl p-6">

        <h3 className="text-lg font-semibold mb-5">
          Product Details
        </h3>

        <form className="space-y-4">

          <div>

            <label className="text-sm text-gray-600">
              Product Name
            </label>

            <input
              type="text"
              value={product.name}
              disabled
              className="w-full border px-3 py-2 rounded-lg mt-1 bg-gray-50"
            />

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Category
            </label>

            <select
              value={product.category}
              disabled
              className="w-full border px-3 py-2 rounded-lg mt-1 bg-gray-50"
            >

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
                value={Number(product.price).toFixed(2)}
                disabled
                className="w-full border pl-7 pr-3 py-2 rounded-lg bg-gray-50"
              />

            </div>

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Stock Quantity
            </label>

            <input
              type="number"
              value={product.quantity}
              disabled
              className="w-full border px-3 py-2 rounded-lg mt-1 bg-gray-50"
            />

          </div>

          <div className="flex justify-end pt-3">

            <button
              type="button"
              onClick={() => setShow(false)}
              className="border px-4 py-2 rounded-lg bg-gray-50 shadow"
            >
              Close
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default ViewProductModal;
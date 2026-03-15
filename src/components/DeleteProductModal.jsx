function DeleteProductModal({ product, setShow, onDelete }) {

  const handleDelete = () => {

    onDelete(product.id);

    setShow(false);
  };

  return (

    <div className="z-50 fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[400px] rounded-xl p-6">

        <h3 className="text-lg font-semibold text-red-600">
          Delete Product
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Are you sure you want to delete this product?
        </p>

        <div className="flex justify-end gap-3 mt-5">

          <button
            onClick={() => setShow(false)}
            className="border px-4 py-2 rounded-lg bg-gray-50 shadow"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteProductModal;
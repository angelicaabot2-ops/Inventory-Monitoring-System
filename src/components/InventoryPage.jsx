import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faPen,
  faTrash,
  faMagnifyingGlass,
  faCirclePlus,
  faRotate
} from "@fortawesome/free-solid-svg-icons";

import AddProductModal from "./AddProductModal";
import EditProductModal from "./EditProductModal";
import DeleteProductModal from "./DeleteProductModal";
import ViewProductModal from "./ViewProductModal";

function InventoryPage({ products, setProducts }) {

  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("All");

  const [selected, setSelected] = useState(null);

  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [showView, setShowView] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [tableKey, setTableKey] = useState(0);

  const rowsPerPage = 10;
  const LOW_STOCK_LIMIT = 10;


  useEffect(() => {

    if (showAdd || showEdit || showDelete || showView) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

  }, [showAdd, showEdit, showDelete, showView]);


  const handleAddProduct = (data) => {

    const newProduct = {
      id: Date.now(),
      ...data
    };

    setProducts(prev => [newProduct, ...prev]);
  };


  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };


  const handleEditProduct = (updated) => {

    setProducts(prev =>
      prev.map(p => (p.id === updated.id ? updated : p))
    );

  };


  const filtered = products.filter(p => {

    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());

  const matchStock =
  stockFilter === "All" ||
  (stockFilter === "Low Stock" && p.quantity > 0 && p.quantity <= LOW_STOCK_LIMIT) ||
  (stockFilter === "In Stock" && p.quantity > LOW_STOCK_LIMIT) ||
  (stockFilter === "No Stock" && p.quantity === 0);

    return matchSearch && matchStock;

  });

  useEffect(() => {
    setCurrentPage(1);
  }, [search, stockFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentRows = filtered.slice(startIndex, startIndex + rowsPerPage);

 const getStockStyle = (qty) => {

  if (qty === 0) {
    return "bg-gray-200 text-gray-700";
  }

  if (qty <= LOW_STOCK_LIMIT) {
    return "bg-red-100 text-red-700";
  }

  return "bg-green-100 text-green-700";

};

  const handleRefreshTable = () => {

  setSearch("");
  setStockFilter("All");
  setCurrentPage(1);

  // force table refresh
  setTableKey(prev => prev + 1);

};

  return (

    <div className="space-y-6">


      <div className="flex flex-col lg:flex-row lg:justify-between gap-4">

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:max-w-[600px]">


          <div className="relative w-full">

            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-10 pr-4 py-2.5 text-sm"
            />

          </div>


          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="border px-4 py-2.5 rounded-lg text-sm w-full sm:w-[160px]"
          >
            <option>All</option>
            <option>In Stock</option>
            <option>Low Stock</option>
            <option>No Stock</option>
          </select>

        </div>


        <div className="flex gap-2">

          <button
            onClick={handleRefreshTable}
            className="border px-4 py-2 rounded-lg"
          >
            <FontAwesomeIcon icon={faRotate} />
          </button>

          <button
            onClick={() => setShowAdd(true)}
            className="bg-[#4C1D95] text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faCirclePlus} />
            Add Product
          </button>

        </div>

      </div>


      <div key={tableKey} className="bg-white rounded-xl border shadow-sm overflow-x-auto">

        <table className="w-full text-sm">

          <thead className="bg-gray-50">

            <tr>

              <th className="px-6 py-3 text-left">Product</th>
              <th className="px-6 py-3 text-left">Category</th>
              <th className="px-6 py-3 text-left">Price</th>
              <th className="px-6 py-3 text-left">Quantity</th>
              <th className="px-6 py-3 text-left">Stock Status</th>
              <th className="px-6 py-3 text-center">Actions</th>

            </tr>

          </thead>

          <tbody className="divide-y">

            {currentRows.length > 0 ? (

              currentRows.map(p => (

                <tr key={p.id}>

                  <td className="px-6 py-4 font-medium">
                    {p.name}
                  </td>

                  <td className="px-6 py-4">
                    {p.category}
                  </td>

                  <td className="px-6 py-4">
                    ₱{Number(p.price).toFixed(2)}
                  </td>

                  <td className="px-6 py-4">
                    {p.quantity}
                  </td>

                  <td className="px-6 py-4">

                    <span className={`px-3 py-1 text-xs rounded-full ${getStockStyle(p.quantity)}`}>
                      {p.quantity === 0
                        ? "No Stock"
                        : p.quantity <= LOW_STOCK_LIMIT
                        ? "Low Stock"
                        : "In Stock"}
                      </span>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => {
                          setSelected(p)
                          setShowView(true)
                        }}
                        className="text-blue-600"
                      >
                        <FontAwesomeIcon icon={faEye} />
                      </button>

                      <button
                        onClick={() => {
                          setSelected(p)
                          setShowEdit(true)
                        }}
                        className="text-green-600"
                      >
                        <FontAwesomeIcon icon={faPen} />
                      </button>

                      <button
                        onClick={() => {
                          setSelected(p)
                          setShowDelete(true)
                        }}
                        className="text-red-600"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="6" className="text-center py-8 text-gray-500">
                  No products found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>


      <div className="flex justify-between items-center">

        <p className="text-sm text-gray-500">
          Showing {filtered.length === 0 ? 0 : startIndex + 1} -
          {Math.min(startIndex + rowsPerPage, filtered.length)} of {filtered.length}
        </p>

        <div className="flex gap-2">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            className="border px-3 py-1 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            className="border px-3 py-1 rounded disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>


      {showAdd && (
        <AddProductModal
          setShow={setShowAdd}
          onAdd={handleAddProduct}
        />
      )}

      {showEdit && (
        <EditProductModal
          product={selected}
          setShow={setShowEdit}
          onEdit={handleEditProduct}
        />
      )}

      {showDelete && (
        <DeleteProductModal
          product={selected}
          setShow={setShowDelete}
          onDelete={handleDeleteProduct}
        />
      )}

      {showView && (
        <ViewProductModal
          product={selected}
          setShow={setShowView}
        />
      )}

    </div>

  );

}

export default InventoryPage;
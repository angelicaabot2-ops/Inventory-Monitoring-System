import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faPen,
  faTrash,
  faMagnifyingGlass,
  faCirclePlus,
} from "@fortawesome/free-solid-svg-icons";

import AddComplaintModal from "./AddComplaintModal";
import ViewComplaintModal from "./ViewComplaintModal";
import EditComplaintModal from "./EditComplaintModal";
import DeleteComplaintModal from "./DeleteComplaintModal";

function ComplaintsPage({ complaints, setComplaints }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  const handleAddComplaint = (data) => {
    const newComplaint = {
      id: Date.now(),
      ...data,
      status: "Pending",
    };

    setComplaints((prev) => [newComplaint, ...prev]);
  };

  const handleDeleteComplaint = (id) => {
    setComplaints((prev) => prev.filter((c) => c.id !== id));
  };

  const handleEditComplaint = (updated) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
  };

  const filtered = complaints.filter((c) => {
    const matchSearch =
      c.resident.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase());

    const matchStatus = statusFilter === "All" || c.status === statusFilter;

    return matchSearch && matchStatus;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentRows = filtered.slice(startIndex, startIndex + rowsPerPage);

  const getStatusStyle = (status) => {
    if (status === "Pending") {
      return "bg-yellow-100 text-yellow-700";
    }
    if (status === "In Progress") {
      return "bg-blue-100 text-blue-700";
    }
    return "bg-green-100 text-green-700";
  };

  return (
    <div className="space-y-6">
      {/* TOP CONTROLS */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          {/* SEARCH */}
          <div className="relative flex-[2]">
            

            <input
              type="text"
              placeholder="Search complaints..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-700"
            />
          </div>

          {/* STATUS FILTER */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-auto flex-[1] min-w-[160px] bg-white border border-gray-200 px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-700"
          >
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>

        {/* ADD BUTTON */}
        <button
          onClick={() => setShowAdd(true)}
          className="bg-[#4C1D95] text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-purple-800 font-semibold w-full sm:w-auto"
        >
          <FontAwesomeIcon icon={faCirclePlus} />
          Add Complaint
        </button>
      </div>

      {/* DESKTOP/TABLET TABLE */}
      <div className="hidden md:block bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-gray-50 text-sm">
            <tr>
              <th className="px-4 lg:px-6 py-3 text-left">Resident</th>
              <th className="px-4 lg:px-6 py-3 text-left">Category</th>
              <th className="px-4 lg:px-6 py-3 text-left">Status</th>
              <th className="px-4 lg:px-6 py-3 text-left">Date</th>
              <th className="px-4 lg:px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {currentRows.length > 0 ? (
              currentRows.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 lg:px-6 py-4 font-medium text-gray-700">
                    {c.resident}
                  </td>

                  <td className="px-4 lg:px-6 py-4 text-gray-600">
                    {c.category}
                  </td>

                  <td className="px-4 lg:px-6 py-4">
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusStyle(
                        c.status
                      )}`}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td className="px-4 lg:px-6 py-4 text-gray-500">
                    {c.dateReported}
                  </td>

                  <td className="px-4 lg:px-6 py-4">
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => {
                          setSelected(c);
                          setShowView(true);
                        }}
                        className="text-blue-600 hover:scale-110 transition"
                      >
                        <FontAwesomeIcon icon={faEye} />
                      </button>

                      <button
                        onClick={() => {
                          setSelected(c);
                          setShowEdit(true);
                        }}
                        className="text-green-600 hover:scale-110 transition"
                      >
                        <FontAwesomeIcon icon={faPen} />
                      </button>

                      <button
                        onClick={() => {
                          setSelected(c);
                          setShowDelete(true);
                        }}
                        className="text-red-600 hover:scale-110 transition"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-8 text-center text-gray-500"
                >
                  No complaints found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {currentRows.length > 0 ? (
          currentRows.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm">
                    {c.resident}
                  </h3>
                  <p className="text-sm text-gray-500">{c.category}</p>
                </div>

                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusStyle(
                    c.status
                  )}`}
                >
                  {c.status}
                </span>
              </div>

              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  <span className="font-medium text-gray-700">Date:</span>{" "}
                  {c.dateReported}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() => {
                    setSelected(c);
                    setShowView(true);
                  }}
                  className="flex-1 min-w-[90px] border border-blue-200 text-blue-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-50"
                >
                  <FontAwesomeIcon icon={faEye} className="mr-2" />
                  View
                </button>

                <button
                  onClick={() => {
                    setSelected(c);
                    setShowEdit(true);
                  }}
                  className="flex-1 min-w-[90px] border border-green-200 text-green-600 py-2 rounded-lg text-sm font-medium hover:bg-green-50"
                >
                  <FontAwesomeIcon icon={faPen} className="mr-2" />
                  Edit
                </button>

                <button
                  onClick={() => {
                    setSelected(c);
                    setShowDelete(true);
                  }}
                  className="flex-1 min-w-[90px] border border-red-200 text-red-600 py-2 rounded-lg text-sm font-medium hover:bg-red-50"
                >
                  <FontAwesomeIcon icon={faTrash} className="mr-2" />
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center text-gray-500">
            No complaints found.
          </div>
        )}
      </div>

      {/* PAGINATION */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
          <p className="text-sm text-gray-500 text-center md:text-left">
            {filtered.length > 0
              ? `Showing ${startIndex + 1} - ${Math.min(
                  startIndex + rowsPerPage,
                  filtered.length
                )} of ${filtered.length}`
              : "Showing 0 of 0"}
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            <button
              disabled={currentPage === 1 || filtered.length === 0}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1.5 border rounded disabled:opacity-40 text-sm"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                disabled={filtered.length === 0}
                className={`px-3 py-1.5 border rounded text-sm ${
                  currentPage === i + 1 ? "bg-[#4C1D95] text-white" : ""
                } disabled:opacity-40`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages || filtered.length === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1.5 border rounded disabled:opacity-40 text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {showAdd && (
        <AddComplaintModal setShow={setShowAdd} onAdd={handleAddComplaint} />
      )}

      {showView && (
        <ViewComplaintModal complaint={selected} setShow={setShowView} />
      )}

      {showEdit && (
        <EditComplaintModal
          complaint={selected}
          setShow={setShowEdit}
          onEdit={handleEditComplaint}
        />
      )}

      {showDelete && (
        <DeleteComplaintModal
          complaint={selected}
          setShow={setShowDelete}
          onDelete={handleDeleteComplaint}
        />
      )}
    </div>
  );
}

export default ComplaintsPage;
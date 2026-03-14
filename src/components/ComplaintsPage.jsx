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

    const matchStatus =
      statusFilter === "All" || c.status === statusFilter;

    return matchSearch && matchStatus;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentRows = filtered.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  return (

    <div className="space-y-6">

      {/* TOP CONTROLS */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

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
            className="flex-[1] min-w-[160px] bg-white border border-gray-200 px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-700"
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

      {/* TABLE */}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">

        <table className="w-full text-sm min-w-[700px]">

          <thead className="bg-gray-50 text-sm">

            <tr>
              <th className="px-4 md:px-6 py-3 text-left">Resident</th>
              <th className="px-4 md:px-6 py-3 text-left">Category</th>
              <th className="px-4 md:px-6 py-3 text-left">Status</th>
              <th className="px-4 md:px-6 py-3 text-left">Date</th>
              <th className="px-4 md:px-6 py-3 text-center">Actions</th>
            </tr>

          </thead>

          <tbody className="divide-y divide-gray-100">

            {currentRows.map((c) => (

              <tr key={c.id} className="hover:bg-gray-50">

                <td className="px-4 md:px-6 py-4 font-medium text-gray-700">
                  {c.resident}
                </td>

                <td className="px-4 md:px-6 py-4 text-gray-600">
                  {c.category}
                </td>

                <td className="px-4 md:px-6 py-4">

                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full
                    ${
                      c.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : c.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {c.status}
                  </span>

                </td>

                <td className="px-4 md:px-6 py-4 text-gray-500">
                  {c.dateReported}
                </td>

                <td className="px-4 md:px-6 py-4">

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

            ))}

          </tbody>

        </table>

        {/* PAGINATION */}

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 p-4">

          <p className="text-sm text-gray-500 text-center md:text-left">
            Showing {startIndex + 1} - {Math.min(startIndex + rowsPerPage, filtered.length)} of {filtered.length}
          </p>

          <div className="flex flex-wrap justify-center gap-2">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1 border rounded disabled:opacity-40"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (

              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border rounded ${
                  currentPage === i + 1
                    ? "bg-[#4C1D95] text-white"
                    : ""
                }`}
              >
                {i + 1}
              </button>

            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1 border rounded disabled:opacity-40"
            >
              Next
            </button>

          </div>

        </div>

      </div>

      {showAdd && (
        <AddComplaintModal
          setShow={setShowAdd}
          onAdd={handleAddComplaint}
        />
      )}

      {showView && (
        <ViewComplaintModal
          complaint={selected}
          setShow={setShowView}
        />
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
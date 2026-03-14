function ViewComplaintModal({ complaint, setShow }) {

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[600px] rounded-xl p-6">

        <h3 className="text-lg font-semibold mb-5">
          View Complaint
        </h3>

        <div className="space-y-4">

          <div>

            <label className="text-sm text-gray-600">
              Resident Name
            </label>

            <input
              type="text"
              value={complaint.resident}
              disabled
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100"
            />

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Category
            </label>

            <input
              type="text"
              value={complaint.category}
              disabled
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100"
            />

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Location
            </label>

            <input
              type="text"
              value={complaint.location}
              disabled
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100"
            />

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Date Reported
            </label>

            <input
              type="date"
              value={complaint.dateReported}
              disabled
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100"
            />

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Description
            </label>

            <textarea
              value={complaint.description}
              disabled
              className="w-full border rounded-lg px-3 py-2 mt-1 h-24 resize-none bg-gray-100"
            />

          </div>

          <div className="flex justify-end pt-2">

            <button
              onClick={() => setShow(false)}
              className="bg-[#4C1D95] text-white px-4 py-2 rounded-lg hover:bg-purple-800"
            >
              Close
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default ViewComplaintModal;
import { useState } from "react";

function AddComplaintModal({ setShow, onAdd }) {

  const [form, setForm] = useState({
    resident: "",
    category: "Noise Complaint",
    location: "",
    dateReported: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      ...form,
      title: form.category
    });

    setShow(false);
  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[600px] rounded-xl p-6">

        <h3 className="text-lg font-semibold mb-5">
          Add Complaint
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm text-gray-600">
                Resident Name
              </label>

              <input
                type="text"
                name="resident"
                value={form.resident}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 mt-1"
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
                className="w-full border rounded-lg px-3 py-2 mt-1"
              >
                <option>Noise Complaint</option>
                <option>Garbage Collection</option>
                <option>Street Light</option>
                <option>Drainage Problem</option>
                <option>Road Damage</option>
              </select>

            </div>

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1"
              required
            />

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Date Reported
            </label>

            <input
              type="date"
              name="dateReported"
              value={form.dateReported}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1"
              required
            />

          </div>

          <div>

            <label className="text-sm text-gray-600">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 h-24 resize-none"
              required
            />

          </div>

          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={() => setShow(false)}
              className="px-4 py-2 border rounded-lg shadow"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#4C1D95] text-white px-4 py-2 rounded-lg hover:bg-purple-900"
            >
              Add Complaint
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default AddComplaintModal;
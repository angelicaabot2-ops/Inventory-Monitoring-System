function DeleteComplaintModal({ complaint, setShow, onDelete }) {

  const handleDelete = () => {

    onDelete(complaint.id)

    setShow(false)

  }

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[400px] rounded-xl p-6 space-y-4">

        <h3 className="text-lg font-semibold text-red-600">
          Delete Complaint
        </h3>

        <p className="text-sm text-gray-600">
          Are you sure you want to delete this complaint?
        </p>

        <div className="flex gap-4 pt-4 justify-end">

          <button
            onClick={() => setShow(false)}
            className="border px-4 py-2 rounded-md shadow hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-md shadow hover:bg-red-700"
          >
            Delete
          </button>

        </div>

      </div>

    </div>

  )

}

export default DeleteComplaintModal
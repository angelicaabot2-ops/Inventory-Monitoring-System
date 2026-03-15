import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faCircleCheck,
  faBoxesStacked,
} from "@fortawesome/free-solid-svg-icons";

const notifications = [
  {
    id: 1,
    title: "Low Stock Alert",
    message: "Cooking Oil stock is running low (5 left)",
    time: "2 minutes ago",
    type: "low",
  },
  {
    id: 2,
    title: "Product Added",
    message: "New product 'Rice 5kg' has been added to inventory",
    time: "10 minutes ago",
    type: "added",
  },
  {
    id: 3,
    title: "Out of Stock",
    message: "Milk Powder is currently out of stock",
    time: "1 hour ago",
    type: "out",
  },
];

function NotificationModal({ setShow }) {
  return (
    <div className="absolute right-6 top-16 w-[360px] bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">

      <div className="px-5 py-4 border-b bg-gray-50">
        <h3 className="font-semibold text-gray-700">
          Inventory Notifications
        </h3>
      </div>

      <div className="max-h-[320px] overflow-y-auto">

        {notifications.map((n) => (

          <div
            key={n.id}
            className="flex gap-3 px-5 py-4 hover:bg-gray-50 transition"
          >

            <div
              className={`mt-1 w-8 h-8 flex items-center justify-center rounded-full
              ${
                n.type === "low"
                  ? "bg-yellow-100 text-yellow-600"
                  : n.type === "added"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              <FontAwesomeIcon
                icon={
                  n.type === "low"
                    ? faTriangleExclamation
                    : n.type === "added"
                    ? faBoxesStacked
                    : faCircleCheck
                }
              />
            </div>

            <div className="flex-1">

              <p className="text-sm font-medium text-gray-700">
                {n.title}
              </p>

              <p className="text-xs text-gray-500">
                {n.message}
              </p>

              <p className="text-[11px] text-gray-400 mt-1">
                {n.time}
              </p>

            </div>

          </div>

        ))}

      </div>

      <div className="text-center border-t p-3">

        <button
          onClick={() => setShow(false)}
          className="text-sm text-purple-700 font-semibold hover:underline"
        >
          Close
        </button>

      </div>

    </div>
  );
}

export default NotificationModal;
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faCircleCheck,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";

const notifications = [
  {
    id: 1,
    title: "New Complaint Submitted",
    message: "Juan Dela Cruz reported 'Broken Street Light'",
    time: "2 minutes ago",
    type: "pending",
  },
  {
    id: 2,
    title: "Complaint Updated",
    message: "Garbage Not Collected is now In Progress",
    time: "15 minutes ago",
    type: "progress",
  },
  {
    id: 3,
    title: "Complaint Resolved",
    message: "Road Damage has been resolved",
    time: "1 hour ago",
    type: "resolved",
  },
];

function NotificationModal({ setShow }) {
  return (
    <div className="absolute right-6 top-16 w-[360px] bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">

      <div className="px-5 py-4 border-b bg-gray-50">
        <h3 className="font-semibold text-gray-700">
          Notifications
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
                n.type === "pending"
                  ? "bg-yellow-100 text-yellow-600"
                  : n.type === "progress"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-green-100 text-green-600"
              }`}
            >
              <FontAwesomeIcon
                icon={
                  n.type === "pending"
                    ? faTriangleExclamation
                    : n.type === "progress"
                    ? faSpinner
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
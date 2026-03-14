import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboardList,
  faClock,
  faSpinner,
  faCircleCheck,
  faBell,
} from "@fortawesome/free-solid-svg-icons";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function Dashboard({ dashboardData, complaints, setActivePage }) {

  const stats = [
    { title: "Total Complaints", value: dashboardData.total, icon: faClipboardList },
    { title: "Pending", value: dashboardData.pending, icon: faClock },
    { title: "In Progress", value: dashboardData.inProgress, icon: faSpinner },
    { title: "Resolved", value: dashboardData.resolved, icon: faCircleCheck },
  ];

  const chartData = [
    { name: "Pending", value: dashboardData.pending },
    { name: "In Progress", value: dashboardData.inProgress },
    { name: "Resolved", value: dashboardData.resolved },
  ];

  const notifications = [
    {
      id: 1,
      type: "Pending",
      title: "New Complaint Submitted",
      message: "Juan Dela Cruz reported Broken Street Light",
      time: "5 minutes ago",
    },
    {
      id: 2,
      type: "Progress",
      title: "Complaint In Progress",
      message: "Garbage Not Collected is now being handled",
      time: "1 hour ago",
    },
    {
      id: 3,
      type: "Resolved",
      title: "Complaint Resolved",
      message: "Road Damage has been fixed",
      time: "Yesterday",
    },
  ];

  const latestComplaints = complaints.slice(0,5);

  return (
    <div className="p-4 md:p-6 space-y-6 w-full max-w-full overflow-x-hidden">

      {/* CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <h3 className="text-2xl font-semibold text-gray-800">
                {stat.value}
              </h3>
            </div>

            <div className="bg-purple-100 text-[#4C1D95] p-3 rounded-lg">
              <FontAwesomeIcon icon={stat.icon} />
            </div>
          </div>
        ))}

      </div>


      {/* GRAPH */}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 w-full">

        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Complaint Status Overview
        </h3>

        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{fontSize:12}} />
            <YAxis tick={{fontSize:12}} />
            <Tooltip />
            <Bar dataKey="value" fill="#4C1D95" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>

      </div>


      {/* MAIN CONTENT */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LATEST COMPLAINTS */}

        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">

          <div className="flex justify-between items-center mb-4">

            <h3 className="text-lg font-semibold text-gray-800">
              Latest Complaints
            </h3>

            <button
              onClick={() => setActivePage("complaints")}
              className="text-xs bg-[#4C1D95] shadow-md text-white rounded-md px-2 py-1 font-medium"
            >
              View All
            </button>

          </div>

          {/* TABLE SCROLL ONLY */}

          <div className="overflow-x-auto">

            <table className="w-full text-sm min-w-[500px]">

              <thead className="text-left border-b">
                <tr>
                  <th className="py-2">Resident</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody className="divide-y">

                {latestComplaints.map((complaint) => (
                  <tr key={complaint.id} className="hover:bg-gray-50">

                    <td className="py-3">{complaint.resident}</td>
                    <td>{complaint.title}</td>

                    <td>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium
                        ${
                          complaint.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : complaint.status === "In Progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {complaint.status}
                      </span>
                    </td>

                    <td className="text-gray-500">
                      {complaint.dateReported}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>


        {/* NOTIFICATIONS */}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">

          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon icon={faBell} className="text-[#4C1D95]" />
            <h3 className="text-lg font-semibold text-gray-800">
              Notifications
            </h3>
          </div>

          <div className="space-y-4">

            {notifications.map((notif) => (
              <div key={notif.id} className="border p-3 rounded-lg border-gray-100">

                <div className="flex justify-between items-center">

                  <p className="text-sm font-semibold">{notif.title}</p>

                  <p
                    className={`text-[10px] px-2 py-1 rounded-md
                    ${
                      notif.type === "Pending"
                        ? "bg-yellow-100 text-yellow-600"
                        : notif.type === "Progress"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {notif.type}
                  </p>

                </div>

                <p className="text-xs text-gray-700 mt-1">{notif.message}</p>
                <span className="text-[10px] text-gray-400">{notif.time}</span>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxesStacked,
  faTriangleExclamation,
  faCheckCircle,
  faBoxOpen,
  faBell,
} from "@fortawesome/free-solid-svg-icons";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Dashboard({ dashboardData, products, setActivePage }) {

  const LOW_STOCK_LIMIT = 10;

  const stats = [
    {
      title: "Total Products",
      value: dashboardData.totalProducts,
      icon: faBoxesStacked,
    },
    {
      title: "Low Stock",
      value: dashboardData.lowStock,
      icon: faTriangleExclamation,
    },
    {
      title: "In Stock",
      value: dashboardData.inStock,
      icon: faCheckCircle,
    },
    {
      title: "Out of Stock",
      value: products.filter(p => p.quantity === 0).length,
      icon: faBoxOpen,
    },
  ];

  const chartData = [
    { name: "Low Stock", value: dashboardData.lowStock },
    { name: "In Stock", value: dashboardData.inStock },
    { name: "Out of Stock", value: products.filter(p => p.quantity === 0).length },
  ];

  const lowStockProducts = products
    .filter(p => p.quantity <= LOW_STOCK_LIMIT)
    .slice(0, 10);

  const latestProducts = products.slice(0, 5);

  const notifications = lowStockProducts.map((p, index) => ({
    id: index,
    type: "Low Stock",
    title: "Low Stock Alert",
    message: `${p.name} is running low (${p.quantity} left)`,
    time: "Inventory Alert",
  }));

  return (

    <div className="p-4 md:p-6 space-y-6 w-full max-w-full overflow-x-hidden">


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


      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 w-full">

        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Inventory Stock Overview
        </h3>

        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="value" fill="#4C1D95" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>

      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">

          <div className="flex justify-between items-center mb-4">

            <h3 className="text-lg font-semibold text-gray-800">
              Latest Products
            </h3>

            <button
              onClick={() => setActivePage("inventory")}
              className="text-xs bg-[#4C1D95] shadow-md text-white rounded-md px-2 py-1 font-medium"
            >
              View Inventory
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-sm min-w-[500px]">

              <thead className="text-left border-b">
                <tr>
                  <th className="py-2">Product</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody className="divide-y">

                {latestProducts.map((product) => (

                  <tr key={product.id} className="hover:bg-gray-50">

                    <td className="py-3">{product.name}</td>

                    <td>{product.category}</td>

                    <td>{product.quantity}</td>

                    <td>

                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          product.quantity === 0
                            ? "bg-red-100 text-red-700"
                            : product.quantity <= LOW_STOCK_LIMIT
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {product.quantity === 0
                          ? "Out of Stock"
                          : product.quantity <= LOW_STOCK_LIMIT
                          ? "Low Stock"
                          : "In Stock"}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>


        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">

          {/* HEADER */}

          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon icon={faBell} className="text-[#4C1D95]" />
            <h3 className="text-lg font-semibold text-gray-800">
              Inventory Alerts
            </h3>
          </div>


          <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[260px]">

            {notifications.length === 0 && (
              <p className="text-sm text-gray-500">
                No low stock alerts.
              </p>
            )}

            {notifications.map((notif) => (

              <div
                key={notif.id}
                className="border p-3 rounded-lg border-gray-100"
              >

                <div className="flex justify-between items-center">

                  <p className="text-sm font-semibold">
                    {notif.title}
                  </p>

                  <p className="text-[10px] px-2 py-1 rounded-md bg-yellow-100 text-yellow-700">
                    {notif.type}
                  </p>

                </div>

                <p className="text-xs text-gray-700 mt-1">
                  {notif.message}
                </p>

                <span className="text-[10px] text-gray-400">
                  {notif.time}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;
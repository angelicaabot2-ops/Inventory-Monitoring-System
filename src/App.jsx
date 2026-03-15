import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import ComplaintsPage from "./components/ComplaintsPage";
import LandingPage from "./components/LandingPage";

const residents = [
  "Juan Dela Cruz",
  "Maria Santos",
  "Pedro Reyes",
  "Ana Cruz",
  "Mark Lopez",
  "Jose Garcia",
];

const statuses = ["Pending", "In Progress", "Resolved"];
const priorities = ["Low", "Medium", "High"];

const categories = [
  "Street Light Repair",
  "Waste Collection",
  "Drainage Problem",
  "Noise Complaint",
  "Road Issue",
];

const generateComplaints = () => {
  const data = [];

  for (let i = 1; i <= 50; i++) {
    data.push({
      id: i,
      resident: residents[Math.floor(Math.random() * residents.length)],
      category: categories[Math.floor(Math.random() * categories.length)],
      location: "Purok " + (Math.floor(Math.random() * 5) + 1),
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      dateReported: "2026-03-" + (Math.floor(Math.random() * 20) + 1),
      description: "Sample complaint description.",
      title: "Sample Complaint " + i,
    });
  }

  return data;
};

function App() {
  const [complaints, setComplaints] = useState(generateComplaints());

  const [activePage, setActivePage] = useState(() => {
    return localStorage.getItem("activePage") || "landing";
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("activePage", activePage);
  }, [activePage]);

  const dashboardData = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "Pending").length,
    inProgress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
  };

  return (
    <>
      {activePage === "landing" && (
        <LandingPage setActivePage={setActivePage} />
      )}

      {activePage !== "landing" && (
        <div className="flex h-screen overflow-hidden bg-gray-100">
          <Sidebar
            activePage={activePage}
            setActivePage={setActivePage}
            open={sidebarOpen}
            setOpen={setSidebarOpen}
          />

          <div className="flex-1 flex flex-col h-screen overflow-hidden md:ml-0">
            <Navbar
              activePage={activePage}
              setSidebarOpen={setSidebarOpen}
            />

            <main className="flex-1 overflow-y-auto overflow-x-hidden">
              {activePage === "dashboard" && (
                <Dashboard
                  dashboardData={dashboardData}
                  complaints={complaints}
                  setActivePage={setActivePage}
                />
              )}

              {activePage === "complaints" && (
                <div className="p-6">
                  <ComplaintsPage
                    complaints={complaints}
                    setComplaints={setComplaints}
                  />
                </div>
              )}
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
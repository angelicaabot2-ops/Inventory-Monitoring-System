import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import Dashboard from "./components/Dashboard"
import ComplaintsPage from "./components/ComplaintsPage"
import LandingPage from "./components/LandingPage"

const residents = [
  "Juan Dela Cruz",
  "Maria Santos",
  "Pedro Reyes",
  "Ana Cruz",
  "Mark Lopez",
  "Jose Garcia",
]

const statuses = ["Pending", "In Progress", "Resolved"]
const priorities = ["Low", "Medium", "High"]

const categories = [
  "Street Light Repair",
  "Waste Collection",
  "Drainage Problem",
  "Noise Complaint",
  "Road Issue",
]

const generateComplaints = () => {
  const data = []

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
    })
  }

  return data
}

function App() {

  const [complaints, setComplaints] = useState(generateComplaints())

  // Load saved page
  const [activePage, setActivePage] = useState(() => {
    return localStorage.getItem("activePage") || "landing"
  })

  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Save page when it changes
  useEffect(() => {
    localStorage.setItem("activePage", activePage)
  }, [activePage])


  const dashboardData = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "Pending").length,
    inProgress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
  }

  return (
    <>

      {/* LANDING PAGE */}
      {activePage === "landing" && (
        <LandingPage setActivePage={setActivePage} />
      )}

      {/* SYSTEM */}
      {activePage !== "landing" && (

        <div className="flex min-h-screen bg-gray-100">

          <Sidebar
            activePage={activePage}
            setActivePage={setActivePage}
            open={sidebarOpen}
            setOpen={setSidebarOpen}
          />

          <div className="flex-1 flex flex-col">

            <Navbar
              activePage={activePage}
              setSidebarOpen={setSidebarOpen}
            />

            {activePage === "dashboard" && (
              <Dashboard
                dashboardData={dashboardData}
                complaints={complaints}
                setActivePage={setActivePage}
              />
            )}

            {activePage === "complaints" && (
              <main className="p-6">
                <ComplaintsPage
                  complaints={complaints}
                  setComplaints={setComplaints}
                />
              </main>
            )}

          </div>

        </div>

      )}

    </>
  )
}

export default App
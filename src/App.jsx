import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import DashboardCards from './components/DashboardCards'
import ComplaintForm from './components/ComplaintForm'
import FilterBar from './components/FilterBar'
import ComplaintList from './components/ComplaintList'
import NotificationMessage from './components/NotificationMessage'

const initialComplaints = [
  {
    id: 1,
    resident: 'Juan Dela Cruz',
    title: 'Blocked Drainage Canal',
    category: 'Drainage Problem',
    location: 'Purok 1',
    priority: 'High',
    status: 'Pending',
    dateReported: '2026-03-09',
    description: 'The canal is clogged with plastic and causes flooding after heavy rain.',
  },
  {
    id: 2,
    resident: 'Maria Santos',
    title: 'Broken Street Light',
    category: 'Street Light Repair',
    location: 'Purok 3',
    priority: 'Medium',
    status: 'In Progress',
    dateReported: '2026-03-10',
    description: 'The light near the covered court is not working at night.',
  },
  {
    id: 3,
    resident: 'Pedro Reyes',
    title: 'Uncollected Garbage',
    category: 'Waste Collection',
    location: 'Purok 2',
    priority: 'High',
    status: 'Resolved',
    dateReported: '2026-03-11',
    description: 'Garbage was not collected for the past three days.',
  },
]

const emptyForm = {
  resident: '',
  title: '',
  category: 'Noise Complaint',
  location: '',
  priority: 'Low',
  status: 'Pending',
  dateReported: '',
  description: '',
}

function App() {
  const [complaints, setComplaints] = useState(initialComplaints)
  const [formData, setFormData] = useState(emptyForm)
  const [filters, setFilters] = useState({
    search: '',
    status: 'All',
    category: 'All',
    priority: 'All',
  })
  const [notification, setNotification] = useState({ message: '', type: '' })

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    window.clearTimeout(window.notificationTimer)
    window.notificationTimer = window.setTimeout(() => {
      setNotification({ message: '', type: '' })
    }, 2500)
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFilterChange = (event) => {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddComplaint = (event) => {
    event.preventDefault()

    if (
      !formData.resident.trim() ||
      !formData.title.trim() ||
      !formData.location.trim() ||
      !formData.dateReported ||
      !formData.description.trim()
    ) {
      showNotification('Please complete all required fields.', 'error')
      return
    }

    const newComplaint = {
      id: Date.now(),
      ...formData,
    }

    setComplaints((prev) => [newComplaint, ...prev])
    setFormData(emptyForm)
    showNotification('Complaint submitted successfully.')
  }

  const handleDeleteComplaint = (id) => {
    setComplaints((prev) => prev.filter((complaint) => complaint.id !== id))
    showNotification('Complaint deleted.', 'warning')
  }

  const handleStatusChange = (id, newStatus) => {
    setComplaints((prev) =>
      prev.map((complaint) =>
        complaint.id === id ? { ...complaint, status: newStatus } : complaint,
      ),
    )
    showNotification(`Complaint marked as ${newStatus}.`)
  }

  const handleResetForm = () => {
    setFormData(emptyForm)
    showNotification('Form has been reset.', 'warning')
  }

  const handleClearFilters = () => {
    setFilters({ search: '', status: 'All', category: 'All', priority: 'All' })
    showNotification('Filters cleared.')
  }

  const filteredComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      const matchesSearch =
        complaint.resident.toLowerCase().includes(filters.search.toLowerCase()) ||
        complaint.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        complaint.location.toLowerCase().includes(filters.search.toLowerCase())

      const matchesStatus = filters.status === 'All' || complaint.status === filters.status
      const matchesCategory =
        filters.category === 'All' || complaint.category === filters.category
      const matchesPriority =
        filters.priority === 'All' || complaint.priority === filters.priority

      return matchesSearch && matchesStatus && matchesCategory && matchesPriority
    })
  }, [complaints, filters])

  const dashboardData = {
    total: complaints.length,
    pending: complaints.filter((item) => item.status === 'Pending').length,
    inProgress: complaints.filter((item) => item.status === 'In Progress').length,
    resolved: complaints.filter((item) => item.status === 'Resolved').length,
    highPriority: complaints.filter((item) => item.priority === 'High').length,
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">React + Vite UI Prototype</p>
            <h1>Barangay Complaint and Issue Tracking System</h1>
            <p className="hero-text">
              A frontend-only system for recording, monitoring, and updating community
              complaints using React state, mock data, and event-driven interactions.
            </p>
          </div>
        </section>

        <NotificationMessage notification={notification} />

        <DashboardCards dashboardData={dashboardData} />

        <section className="content-grid">
          <ComplaintForm
            formData={formData}
            onInputChange={handleInputChange}
            onSubmitComplaint={handleAddComplaint}
            onResetForm={handleResetForm}
          />

          <div className="panel stack-gap">
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
            <ComplaintList
              complaints={filteredComplaints}
              onDeleteComplaint={handleDeleteComplaint}
              onStatusChange={handleStatusChange}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App

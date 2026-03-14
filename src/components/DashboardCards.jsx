const cards = [
  { key: 'total', label: 'Total Complaints' },
  { key: 'pending', label: 'Pending' },
  { key: 'inProgress', label: 'In Progress' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'highPriority', label: 'High Priority' },
]

function DashboardCards({ dashboardData }) {
  return (
    <section className="dashboard-grid">
      {cards.map((card) => (
        <article className="card" key={card.key}>
          <p>{card.label}</p>
          <h3>{dashboardData[card.key]}</h3>
        </article>
      ))}
    </section>
  )
}

export default DashboardCards

function ComplaintItem({ complaint, onDeleteComplaint, onStatusChange }) {
  const statusClass = complaint.status.toLowerCase().replace(/\s/g, '-')
  const priorityClass = complaint.priority.toLowerCase()

  return (
    <article className="complaint-item">
      <div className="complaint-top-row">
        <div>
          <h4>{complaint.title}</h4>
          <p>
            <strong>{complaint.resident}</strong> • {complaint.location}
          </p>
        </div>
        <div className="badge-group">
          <span className={`badge status ${statusClass}`}>{complaint.status}</span>
          <span className={`badge priority ${priorityClass}`}>{complaint.priority}</span>
        </div>
      </div>

      <div className="complaint-meta">
        <span>{complaint.category}</span>
        <span>{complaint.dateReported}</span>
      </div>

      <p className="complaint-description">{complaint.description}</p>

      <div className="button-row">
        <button onClick={() => onStatusChange(complaint.id, 'In Progress')}>
          Set In Progress
        </button>
        <button onClick={() => onStatusChange(complaint.id, 'Resolved')}>
          Mark Resolved
        </button>
        <button className="danger-btn" onClick={() => onDeleteComplaint(complaint.id)}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default ComplaintItem

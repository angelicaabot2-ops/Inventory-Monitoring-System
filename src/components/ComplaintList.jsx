import ComplaintItem from './ComplaintItem'

function ComplaintList({ complaints, onDeleteComplaint, onStatusChange }) {
  return (
    <section>
      <div className="section-heading">
        <h3>Complaint Records</h3>
        <p>{complaints.length} complaint(s) shown</p>
      </div>

      <div className="complaint-list">
        {complaints.length === 0 ? (
          <div className="empty-state">
            <h4>No complaints found</h4>
            <p>Try changing the filters or add a new complaint record.</p>
          </div>
        ) : (
          complaints.map((complaint) => (
            <ComplaintItem
              key={complaint.id}
              complaint={complaint}
              onDeleteComplaint={onDeleteComplaint}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </section>
  )
}

export default ComplaintList

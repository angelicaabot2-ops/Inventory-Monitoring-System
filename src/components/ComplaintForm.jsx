function ComplaintForm({ formData, onInputChange, onSubmitComplaint, onResetForm }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <h3>Complaint Submission Form</h3>
        <p>Use onChange and onSubmit events to capture resident concerns.</p>
      </div>

      <form className="form-grid" onSubmit={onSubmitComplaint}>
        <label>
          Resident Name
          <input
            type="text"
            name="resident"
            value={formData.resident}
            onChange={onInputChange}
            placeholder="Enter resident name"
          />
        </label>

        <label>
          Complaint Title
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={onInputChange}
            placeholder="Enter complaint title"
          />
        </label>

        <label>
          Category
          <select name="category" value={formData.category} onChange={onInputChange}>
            <option>Noise Complaint</option>
            <option>Road Damage</option>
            <option>Drainage Problem</option>
            <option>Waste Collection</option>
            <option>Street Light Repair</option>
            <option>Water Supply Issue</option>
            <option>Public Disturbance</option>
          </select>
        </label>

        <label>
          Location / Purok
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={onInputChange}
            placeholder="Enter location"
          />
        </label>

        <label>
          Priority Level
          <select name="priority" value={formData.priority} onChange={onInputChange}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>

        <label>
          Status
          <select name="status" value={formData.status} onChange={onInputChange}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </label>

        <label>
          Date Reported
          <input
            type="date"
            name="dateReported"
            value={formData.dateReported}
            onChange={onInputChange}
          />
        </label>

        <label className="full-width">
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={onInputChange}
            rows="4"
            placeholder="Describe the complaint in detail"
          />
        </label>

        <div className="button-row full-width">
          <button type="submit" className="primary-btn">
            Submit Complaint
          </button>
          <button type="button" className="secondary-btn" onClick={onResetForm}>
            Reset Form
          </button>
        </div>
      </form>
    </section>
  )
}

export default ComplaintForm

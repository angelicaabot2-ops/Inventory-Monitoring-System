function FilterBar({ filters, onFilterChange, onClearFilters }) {
  return (
    <section>
      <div className="section-heading compact">
        <h3>Search and Filter Complaints</h3>
        <button className="text-btn" onClick={onClearFilters}>
          Clear Filters
        </button>
      </div>

      <div className="filter-grid">
        <label>
          Search
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={onFilterChange}
            placeholder="Search by resident, title, or location"
          />
        </label>

        <label>
          Status
          <select name="status" value={filters.status} onChange={onFilterChange}>
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </label>

        <label>
          Category
          <select name="category" value={filters.category} onChange={onFilterChange}>
            <option>All</option>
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
          Priority
          <select name="priority" value={filters.priority} onChange={onFilterChange}>
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
      </div>
    </section>
  )
}

export default FilterBar

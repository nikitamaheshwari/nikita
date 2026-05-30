interface JobToolbarProps {
  searchQuery:  string
  filterStatus: string
  totalCount:   number
  onSearch:     (query: string) => void
  onFilter:     (status: string) => void
  onSort:       (key: string, dir: 'asc' | 'desc') => void
}

const JobToolbar = ({
  searchQuery, filterStatus, totalCount,
  onSearch, onFilter, onSort
}: JobToolbarProps) => {
  return (
    <div className="job-toolbar">
      <span className="job-toolbar-count">Showing {totalCount} jobs</span>
      <input
        value={searchQuery}
        onChange={e => onSearch(e.target.value)}
        placeholder="Search by title or company..."
      />
      <select
        value={filterStatus}
        onChange={e => onFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="closed">Closed</option>
        <option value="draft">Draft</option>
      </select>
      <div className="job-toolbar-sort">
        <button className="sort-btn" onClick={() => onSort('postedOn', 'desc')}>Sort by Date</button>
        <button className="sort-btn" onClick={() => onSort('salary', 'desc')}>Sort by Salary</button>
      </div>
    </div>
  )
}

export default JobToolbar
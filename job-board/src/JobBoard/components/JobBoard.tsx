import useJobState from '../hooks/useJobState'
import useJobQuery from '../hooks/useJobQuery'
import useJobMutations from '../hooks/useJobMutations'
import JobToolbar from './JobToolbar'
import JobTable from './JobTable'
import '../JobBoard.css'

const JobBoard = () => {

  const {
    searchQuery, filterStatus, sortKey, sortDir, cursor,
    handleSearch, handleFilterStatus, handleSort,
    loadNextPage, reset
  } = useJobState()

  const {
    jobs, isLoading, hasMore, totalCount,
    error, fetchNextPage, refetch
  } = useJobQuery(searchQuery, filterStatus, sortKey, sortDir)

  const {
    applyToJob, isApplying
  } = useJobMutations()

  return (
    <div className="job-board">
      <h1 className="job-board-title">Job Board</h1>
      <JobToolbar
        searchQuery={searchQuery}
        filterStatus={filterStatus}
        totalCount={totalCount}
        onSearch={handleSearch}
        onFilter={handleFilterStatus}
        onSort={handleSort}
      />
      <JobTable
        jobs={jobs}
        isLoading={isLoading}
        hasMore={hasMore}
        error={error}
        appliedJobIds={[]}
        isApplying={isApplying}
        onApply={applyToJob}
        fetchNextPage={fetchNextPage}
        onRetry={refetch}
      />
    </div>
  )
}

export default JobBoard
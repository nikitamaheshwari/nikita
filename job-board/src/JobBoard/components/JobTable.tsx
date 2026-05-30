import type { Job } from '../job.models'
import JobRow from './JobRow'
import JobSkeleton from './JobSkeleton'
import ScrollSentinel from './ScrollSentinel'
import ErrorState from './ErrorState'

interface JobTableProps {
  jobs:           Job[]
  isLoading:      boolean
  hasMore:        boolean
  error:          Error | null
  appliedJobIds:  string[]
  isApplying:     boolean
  onApply:        (jobId: string) => void
  fetchNextPage:  () => void
  onRetry:        () => void
}

const JobTable = ({
  jobs, isLoading, hasMore, error,
  appliedJobIds, isApplying, onApply,
  fetchNextPage, onRetry
}: JobTableProps) => {
  return (
    <div className="job-table-wrapper">
      <table className="job-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Company</th>
            <th>Location</th>
            <th>Type</th>
            <th>Salary</th>
            <th>Posted On</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {error && <ErrorState error={error} onRetry={onRetry} />}
          {isLoading && <JobSkeleton rowCount={5} />}
          {!isLoading && jobs.length === 0 && (
            <tr><td colSpan={8} className="job-table-empty">No jobs found</td></tr>
          )}
          {jobs.map(job => (
            <JobRow
              key={job.id}
              job={job}
              isApplied={appliedJobIds.includes(job.id)}
              isApplying={isApplying}
              onApply={onApply}
            />
          ))}
          {hasMore && <ScrollSentinel onVisible={fetchNextPage} />}
        </tbody>
      </table>
    </div>
  )
}

export default JobTable
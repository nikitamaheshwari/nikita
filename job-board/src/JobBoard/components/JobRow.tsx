import type { Job } from "../job.models"
import JobActions from "./JobActions"

interface jobRowProps {
    job :Job,
    isApplying:boolean,
    isApplied:boolean,
    onApply:(jobId:string) => void

}

const JobRow = ({job, isApplied, isApplying, onApply}:jobRowProps) =>{
    return (
        <tr>
            <td className="job-title-cell">{job.title}</td>
            <td className="job-company-cell">{job.company}</td>
            <td>{job.type}</td>
            <td>{job.location}</td>
            <td className="job-salary-cell">
                {job.salary ? `${job.salary.currency} ${job.salary.min.toLocaleString()} – ${job.salary.max.toLocaleString()}` : 'N/A'}
            </td>
            <td>{job.postedOn}</td>
            <td>
                <span className={`status-badge ${job.status}`}>{job.status}</span>
            </td>
            <td>
                <JobActions jobId={job.id} isApplied={isApplied} isApplying={isApplying} onApply={onApply}/>
            </td>
        </tr>
    )
}
export default JobRow;
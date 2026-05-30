interface JobActionsProps {
    jobId:string,
    isApplied:boolean,
    isApplying:boolean,
    onApply : (jobid:string) => void
}

const JobActions = ({jobId, isApplying,isApplied,onApply}:JobActionsProps) => {
    return (
        <div>
            <button
              className={`apply-btn${isApplied ? ' applied' : ''}`}
              onClick={() => onApply(jobId)}
              disabled={isApplied || isApplying}>
                {isApplied ? '✓ Applied' : isApplying ? 'Applying…' : 'Apply'}
            </button>
        </div>
    )
}
export default JobActions;
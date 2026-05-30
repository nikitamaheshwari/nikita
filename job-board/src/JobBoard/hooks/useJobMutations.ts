import { useMutation, useQueryClient } from "@tanstack/react-query";
import { applyToJob } from "../job-api";

const useJobMutations = () => {
    const  queryClient = useQueryClient();

    const applyJob = useMutation({
        mutationFn : (jobId:string) => applyToJob(jobId),

        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['jobs']})
            queryClient.invalidateQueries({queryKey: ['applications']})

        },
        onError : (error) => {
            console.error("Failed to apply for job", error);
        }
     })
     return {
        applyToJob:applyJob.mutate,
        isApplying:applyJob.isPending,
        applyError:applyJob.error

     }
}
export default useJobMutations
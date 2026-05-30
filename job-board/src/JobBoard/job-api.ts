import type { FetchParams, Job, JobApplication, PageResponse } from "./job.models"

// React way — plain functions
export const fetchJobs = async (params: FetchParams): Promise<PageResponse<Job>> => {
    const queryString = new URLSearchParams({
            page:String(params.page),
            pageSize:String(params.limit),
            ...(params.sortKey && {sortKey:String(params.sortKey)}),
            ...(params.sortDir && {sortDir:String(params.sortDir)}),
            ...(params.filterStatus && {filterStatus: String(params.filterStatus)}),
            ...(params.searchQuery &&{searchQuery:String(params.searchQuery)})
   
    }).toString();

    const response = await fetch(`/api/jobs?${queryString}`);

    if(!response.ok) {
        throw new Error("failed to fetch jobs");
    }
    
    const data = await response.json();
    return data as PageResponse<Job>;
}
export const applyToJob = async (jobId: string): Promise<void> => {
    const response = await fetch(`/api/jobs/${jobId}/apply`, {method:'POST'});
    if(!response.ok) {
        throw new Error("failed to apply for job");

    }
    await response.json();
    return;
    
}
export const fetchApplications = async (userId: string): Promise<PageResponse<JobApplication>> => {
    const response = await fetch(`/api/users/${userId}/applications`);
    if(!response.ok) {
        throw new Error("failed to fetch applications");
    }
    const data = await response.json();
    return data as PageResponse<JobApplication>;
}
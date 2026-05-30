export interface Job{
    id:string;
    title :string; 
    company:string;
    location:string;
    description:string;
    salary?:{ min:number; max:number; currency:string};
    type: 'fullTime' | 'partTime' | 'contract';
    status : 'active' | 'closed' | 'draft';
    postedOn:string;

}
export interface JobApplication {
    userId:string;
    applicationId:string;
    jobId:string;
    status: 'applied' |'interviewing' | 'offered' | 'rejected';
    appliedOn:string;
}

export interface FetchParams {
    searchQuery?:string;
    sortKey: string;
    sortDir? : 'asc' | 'desc';
    filterStatus? : 'active' | 'closed' | 'draft';
    limit:number;
    page:number;
}
export interface PageResponse<T> {
    rows: T[];
    hasMore:boolean;
    total:number;
    
    nextCursor:number | null;
}
export interface SortState {
    sortKey: keyof Job | null;
    sortDir:'asc'|'desc' | null;
}
export interface FilterState {    
    status?: 'active' | 'closed' | 'draft';
    location?: string;
    salaryMin?: number;
    salaryMax?: number;
    searchQuery?: string;
}


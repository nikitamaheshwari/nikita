import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchJobs } from "../job-api";

const useJobQuery = (
  searchQuery: string,
  sortKey: string,
  sortDir: "asc" | "desc",
  filterStatus: 'active'| 'closed' | 'draft',
) => {
  const query = useInfiniteQuery({
    queryKey: ['jobs', searchQuery, filterStatus,sortKey, sortDir],

    queryFn: ({ pageParam = 0 }) =>
      fetchJobs({
        searchQuery,
        filterStatus,
        sortKey,
        sortDir,
        page: pageParam,
        limit: 20, 
      }),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.nextCursor : undefined,
    initialPageParam: 0,
  })
  const jobs = query.data?.pages.flatMap((page) => page.rows) ?? [];
  const totalCount = query.data?.pages[0]?.total ?? 0

  return {
    jobs,
    totalCount,
    isLoading:query.isLoading,
    hasMore:query.hasNextPage,
    error:query.error,
    fetchNextPage:query.fetchNextPage,
    refetch:query.refetch

  }
}
export default useJobQuery 

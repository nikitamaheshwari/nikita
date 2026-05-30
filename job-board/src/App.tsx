
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import JobBoard from './JobBoard/components/JobBoard'

function App() {
  const queryClient = new QueryClient(); 


  return (
    <>
     <QueryClientProvider client={queryClient}>
      <JobBoard />
    </QueryClientProvider>
    </>
  )
}

export default App

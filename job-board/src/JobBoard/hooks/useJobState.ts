import  { useState } from "react";

export default function useJobState() {

    const [sortKey, setSortKey] = useState('postedOn');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [filterStatus, setFilterStatus] = useState('active');
    const [searchQuery, setSearchQuery] = useState('');
    const [cursor, setCursor] = useState(0);

    const handleSort = (key: string, dir: string) => {
        setSortKey(key);
        setSortDir(dir as 'asc' | 'desc');
        setCursor(0);
    }
    const handleSearch = (query:string)=>{
        setSearchQuery(query);
        setCursor(0);


    }
    const handleFilterStatus = (type:string) =>{
        setFilterStatus(type);
        setCursor(0);
    }
    const loadNextPage = () =>{
        setCursor(prev => prev + 1);
    }
    const reset = () => {
    setCursor(0);
 }
    return {
         handleSort,handleSearch,handleFilterStatus,loadNextPage, sortKey
         , sortDir,filterStatus,cursor , searchQuery,reset}
    
}
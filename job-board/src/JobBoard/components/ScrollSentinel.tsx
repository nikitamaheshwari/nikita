import { useEffect, useRef } from "react";

interface scrollSentinelProps {
    onVisible: () => void
}
const ScrollSentinel = ({onVisible} : scrollSentinelProps) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if(!ref.current)
            return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if(entry.isIntersecting) {
                    onVisible();
                }
            })
        })
        observer.observe(ref.current);
        return  ()=>observer.disconnect()
    },[onVisible])

    return <div ref ={ref} style={{height:'1px' }}></div>;
}
export default ScrollSentinel;
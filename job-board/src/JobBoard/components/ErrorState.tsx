

interface ErrorStateProps {
 error:Error | null,
 onRetry: () =>  void;  
}

const ErrorState = ({error , onRetry}:ErrorStateProps) => {


    return <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>{error ? error.message : '' }</h2>
        <button onClick={onRetry}>Retry</button>
    </div>
}
export default ErrorState;
interface JobSkeletonProps {
  rowCount?: number;
}
const JobSkeleton = ({ rowCount = 5 }: JobSkeletonProps) => {
  const skeletonStyles = {
    height: "14px",
    borderRadius: "4px",
    background: "#e0e0e0",
    animation: "pulse 1.5s infinite",
  };
  return (
    <>
      {Array.from({ length: rowCount }).map((_, i) => (
        <tr key={i}>
          <td>
            <div style={skeletonStyles}></div>
          </td>
          <td>
            <div style={skeletonStyles}></div>
          </td>
          <td>
            <div style={skeletonStyles}></div>
          </td>
          <td>
            <div style={skeletonStyles}></div>
          </td>
          <td>
            <div style={skeletonStyles}></div>
          </td>
          <td>
            <div style={skeletonStyles}></div>
          </td>
          <td>
            <div style={skeletonStyles}></div>
          </td>
          <td>
            <div style={skeletonStyles}></div>
          </td>
           ̰
        </tr>
      ))}
    </>
  );
};
export default JobSkeleton;

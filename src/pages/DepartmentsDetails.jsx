import { useParams } from "react-router-dom";

function DepartmentDetails() {
  const { name } = useParams();

  return (
    <div>
      <h1>Department Details</h1>
      <p>Department Name: {name}</p>
    </div>
  );
}

export default DepartmentDetails;
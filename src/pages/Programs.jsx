import { useParams } from "react-router-dom";

function ProgramDetails() {
  const { name } = useParams();

  return (
    <div>
      <h1>Program Details</h1>
      <p>Program Name: {name}</p>
    </div>
  );
}

export default ProgramDetails;
import { useParams } from "react-router-dom";

function NewsDetails() {
  const { id } = useParams();

  return (
    <div>
      <h1>News Detail</h1>
      <p>Displaying details for news item: {id}</p>
    </div>
  );
}

export default NewsDetails;

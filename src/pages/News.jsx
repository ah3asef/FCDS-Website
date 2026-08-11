import { Link } from "react-router-dom";

function News() {
  const sampleNews = [
    { id: "1", title: "School Opens New Arts Wing" },
    { id: "2", title: "Spring Student Exhibition" },
  ];

  return (
    <div>
      <h1>News</h1>
      <p>Latest updates and announcements from FCDS.</p>
      <ul>
        {sampleNews.map((item) => (
          <li key={item.id}>
            <Link to={`/news/${item.id}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default News;

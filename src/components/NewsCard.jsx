import { Link } from 'react-router'

function NewsCard({ id, date, category, title, short }) {
  return (
    <article className="card news-card">
      <p className="news-meta">
        <span className="tag">{category}</span> {date}
      </p>
      <h2>
        <Link to={`/news/${id}`}>{title}</Link>
      </h2>
      <p>{short}</p>
    </article>
  )
}

export default NewsCard

import { Link, useParams } from 'react-router'
import { news } from '../data/news.js'
import NotFound from './NotFound.jsx'

function NewsDetail() {
  // id берётся из адреса /news/:id
  const { id } = useParams()
  const item = news.find((newsItem) => newsItem.id === Number(id))

  if (!item) {
    return <NotFound />
  }

  return (
    <article className="article">
      <title>{`${item.title} | Инженерный колледж E|C`}</title>
      <Link to="/news" className="more">
        ← Все новости
      </Link>
      <p className="news-meta">
        <span className="tag">{item.category}</span> {item.date}
      </p>
      <h1>{item.title}</h1>
      {item.text.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {item.link && <a href={item.link}>Новость на сайте колледжа</a>}
    </article>
  )
}

export default NewsDetail

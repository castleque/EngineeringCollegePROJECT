import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { news } from '../data/news.js'
import NotFound from './NotFound.jsx'

function NewsDetail() {
  // id берётся из адреса /news/:id
  const { id } = useParams()
  const item = news.find((newsItem) => newsItem.id === Number(id))

  // Меняем заголовок вкладки браузера под новость
  useEffect(() => {
    if (item) {
      document.title = `${item.title} | Engineering College`
    }
    // Когда уходим со страницы, возвращаем обычный заголовок
    return () => {
      document.title = 'Программная инженерия | Инженерный колледж'
    }
  }, [item])

  if (!item) {
    return <NotFound />
  }

  return (
    <article className="article">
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

import NewsCard from '../components/NewsCard.jsx'
import { news } from '../data/news.js'

function News() {
  return (
    <>
      <title>Новости | Инженерный колледж E|C</title>
      <h1>Новости и события</h1>
      <div className="cards">
        {news.map((item) => (
          <NewsCard
            key={item.id}
            id={item.id}
            date={item.date}
            category={item.category}
            title={item.title}
            short={item.short}
          />
        ))}
      </div>
    </>
  )
}

export default News

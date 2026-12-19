import { Link } from 'react-router'

function ProgramCard({ id, title, image, short }) {
  return (
    <article className="program-card">
      <img src={image} alt="" width="900" height="600" loading="lazy" />
      <div className="program-card-body">
        <h3>{title}</h3>
        <p>{short}</p>
        <Link to={`/programs/${id}`} className="button-blue" aria-label={`Подробнее: ${title}`}>
          Подробнее
        </Link>
      </div>
    </article>
  )
}

export default ProgramCard

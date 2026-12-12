function Card({ title, subtitle }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </article>
  )
}

export default Card
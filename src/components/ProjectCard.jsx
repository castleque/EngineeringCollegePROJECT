function ProjectCard({ title, category, author, text }) {
  return (
    <article className="project">
      <div className="project-body">
        <span className="tag">{category}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <p className="project-author">{author}</p>
      </div>
    </article>
  )
}

export default ProjectCard

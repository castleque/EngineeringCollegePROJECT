import { Code } from 'lucide-react'

function ProjectCard({ title, category, author, text }) {
  return (
    <article className="project">
      {/* TODO: заменить на реальные данные — скриншот проекта */}
      <div className="project-image">
        <Code size={40} aria-hidden="true" />
      </div>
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

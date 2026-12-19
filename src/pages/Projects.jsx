import { useState } from 'react'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects, projectCategories } from '../data/projects.js'

function Projects() {
  const [category, setCategory] = useState('Все')

  const visibleProjects =
    category === 'Все'
      ? projects
      : projects.filter((project) => project.category === category)

  return (
    <>
      <title>Проекты студентов | Инженерный колледж E|C</title>
      <h1>Проекты студентов</h1>
      <p className="lead">
        Каждый семестр — командный проект с задачей от компании-партнёра. К
        выпуску у студента 4 проекта в портфолио.
      </p>

      <CategoryFilter
        categories={projectCategories}
        active={category}
        onChange={setCategory}
      />

      <div className="cards">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            category={project.category}
            author={project.author}
            text={project.text}
          />
        ))}
      </div>
    </>
  )
}

export default Projects

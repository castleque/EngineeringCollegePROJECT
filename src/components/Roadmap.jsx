import { useEffect, useState } from 'react'
import { semesters } from '../data/semesters.js'

const courses = [1, 2]

function Roadmap() {
  // Курс берём из localStorage, чтобы сайт запомнил выбор
  const [course, setCourse] = useState(() => Number(localStorage.getItem('course')) || 1)

  // При каждой смене курса сохраняем его
  useEffect(() => {
    localStorage.setItem('course', course)
  }, [course])

  const visibleSemesters = semesters.filter((semester) => semester.course === course)

  return (
    <section className="roadmap">
      <div className="roadmap-top">
        <h2>{course} курс</h2>
        <div className="roadmap-buttons">
          {courses.map((number) => (
            <button
              key={number}
              type="button"
              className={number === course ? 'active' : ''}
              aria-pressed={number === course}
              aria-label={`${number} курс`}
              onClick={() => setCourse(number)}
            >
              {number}
            </button>
          ))}
        </div>
      </div>

      <div className="semesters">
        {visibleSemesters.map((semester) => (
          <article key={semester.id}>
            <h3>{semester.title}</h3>
            <p>{semester.id} семестр</p>
            <ul className="bars">
              {semester.subjects.map((subject) => (
                <li key={subject}>{subject}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Roadmap

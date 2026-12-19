import { Link, useParams } from 'react-router'
import { programs } from '../data/programs.js'
import NotFound from './NotFound.jsx'

function ProgramPage() {
  // id направления берётся из адреса /programs/:id
  const { id } = useParams()
  const program = programs.find((item) => item.id === id)

  if (!program) {
    return <NotFound />
  }

  return (
    <>
      <title>{`${program.title} | Инженерный колледж E|C`}</title>
      <Link to="/" className="back-link">
        Все направления
      </Link>

      <section className="program-hero">
        <div>
          <h1>{program.title}</h1>
          <p className="lead">{program.lead}</p>
          <ul className="program-facts">
            <li>70% практики</li>
            <li>Очно, Бишкек</li>
            <li>Диплом государственного образца</li>
          </ul>
          <a className="button-blue" href="https://college.edu.kg/admissions">
            Подать заявку
          </a>
        </div>
        <img src={program.image} alt="" width="900" height="600" />
      </section>

      <section className="section">
        <h2>Чему научишься</h2>
        <div className="cards">
          {program.features.map((feature) => (
            <article key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="plan">
        <h2>Учебный план</h2>
        <div className="semesters program-semesters">
          {program.semesters.map((semester) => (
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

      <section className="section">
        <h2>Кем можно работать</h2>
        <ul className="program-careers">
          {program.careers.map((career) => (
            <li key={career}>{career}</li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default ProgramPage

import { Link } from 'react-router'
import Card from '../components/Card.jsx'
import ProgramRow from '../components/ProgramRow.jsx'
import { facts, mission, history } from '../data/direction.js'
import { programs } from '../data/programs.js'

function About() {
  return (
    <>
      <title>О направлении | Инженерный колледж E|C</title>
      <h1>О направлении</h1>
      <p className="lead">
        Программная инженерия учит создавать сайты, приложения и сервисы: от
        алгоритмов и первого кода до командной работы над реальным продуктом.
      </p>

      <section className="section program-rows" aria-label="Направления колледжа">
        {programs.map((program, index) => (
          <ProgramRow
            key={program.id}
            id={program.id}
            number={index + 1}
            en={program.en}
            title={program.title}
            image={program.image}
            summary={program.summary}
            tags={program.tags}
          />
        ))}
      </section>

      <section className="section">
        <h2>Срок и формат</h2>
        <div className="cards">
          {facts.map((fact) => (
            <Card key={fact.id} title={fact.title} subtitle={fact.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Что изучают</h2>
        <p>
          Java, веб-разработку, компьютерные сети, операционные системы, базы данных, тестирование и DevOps.
          Все предметы по семестрам — в <Link to="/plan">учебном плане</Link>, а
          языки и инструменты — на странице <Link to="/technologies">«Технологии»</Link>.
        </p>
      </section>

      <section className="section">
        <h2>О колледже</h2>
        <p>
          E|C — инженерный колледж в Бишкеке, часть образовательной сети Light
          Academy. Здесь учат на реальных задачах: каждый семестр — командный
          проект для компании-партнёра, у каждого студента есть тьютор и ментор
          из индустрии.
        </p>
        <div className="cards">
          {history.map((item) => (
            <Card key={item.id} title={item.title} subtitle={item.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Миссия и видение</h2>
        <div className="cards mission">
          {mission.map((item) => (
            <article key={item.id} className="card">
              <span className="tag">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default About

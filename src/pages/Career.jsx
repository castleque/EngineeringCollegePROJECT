import Card from '../components/Card.jsx'
import { benefits, partners, internshipSteps } from '../data/careers.js'

function Career() {
  return (
    <>
      <title>Карьера | Инженерный колледж E|C</title>
      <h1>Карьера</h1>
      <p className="lead">
        87% выпускников находят работу в течение шести месяцев после выпуска.
      </p>

      <section className="section">
        <h2>Польза для обеих сторон</h2>
        <div className="cards">
          {benefits.map((benefit) => (
            <Card key={benefit.id} title={benefit.title} subtitle={benefit.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Компании-партнёры</h2>
        <p>У колледжа 62 компании-партнёра. Вот некоторые из них.</p>
        <ul className="partners">
          {partners.map((partner) => (
            <li key={partner.id}>
              <img src={partner.logo} alt={partner.name} width="360" height="169" loading="lazy" />
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Стажировки</h2>
        <p>
          Стажировки начинаются со второго курса: 1–3 месяца в офисе или гибридно
          у компании-партнёра. В четвёртом семестре стажировка входит в учебный план.
        </p>
        <div className="cards">
          {internshipSteps.map((step) => (
            <Card key={step.id} title={step.title} subtitle={step.text} />
          ))}
        </div>
      </section>

      {/* Источник: college.edu.kg/student-life */}
      <section className="section">
        <h2>Истории студентов</h2>
        <div className="quote story">
          <img
            src="/student-aizhan.jpg"
            alt="Айжан Турдубаева"
            width="600"
            height="900"
            loading="lazy"
          />
          <div className="quote-text">
            <p>
              «E|C дал мне больше, чем диплом: уверенность, сильную команду и
              первый реальный проект. Я уже работаю дизайнером, а путь только
              начинается».
            </p>
            <p className="quote-author">
              Айжан Турдубаева, направление «Дизайн», выпуск 2025
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Career

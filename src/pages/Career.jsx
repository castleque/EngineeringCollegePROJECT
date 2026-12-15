import Card from '../components/Card.jsx'
import { careers, partners, internshipSteps } from '../data/careers.js'

function Career() {
  return (
    <>
      <h1>Карьера</h1>
      <p className="lead">
        87% выпускников находят работу в течение шести месяцев после выпуска.
      </p>

      <section className="section">
        <h2>Кем работают выпускники</h2>
        <div className="cards">
          {careers.map((career) => (
            <Card key={career.id} title={career.title} subtitle={career.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Компании-партнёры</h2>
        <p>
          У колледжа 62 компании-партнёра. Они приносят реальные задачи, дают
          менторов из индустрии, стажировки и первую работу сильным выпускникам.
        </p>
        <ul className="partners">
          {partners.map((partner) => (
            <li key={partner.id}>{partner.name}</li>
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
    </>
  )
}

export default Career

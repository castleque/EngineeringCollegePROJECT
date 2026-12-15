import Card from '../components/Card.jsx'
import { careers, partners } from '../data/careers.js'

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
        <p>У колледжа 62 компании-партнёра. Они дают реальные задачи и менторов.</p>
        <ul className="partners">
          {partners.map((partner) => (
            <li key={partner.id}>{partner.name}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Стажировки</h2>
        <p>
          В четвёртом семестре студенты проходят стажировку у компании-партнёра.
          Лучших стажёров партнёры берут на работу.
        </p>
      </section>
    </>
  )
}

export default Career

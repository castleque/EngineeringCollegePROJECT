import { Link } from 'react-router'
import Logo from '../components/Logo.jsx'
import Card from '../components/Card.jsx'
import Terminal from '../components/Terminal.jsx'
import { stats, reasons } from '../data/direction.js'

function Home() {
  return (
    <>
      <section className="hero">
        <Logo className="hero-logo" />
        <div className="hero-content">
          <p className="hero-label">Программная инженерия</p>
          <h1>От первой строки кода до первой работы</h1>
          <p>Два года, четыре семестра, 70% практики в Инженерном колледже.</p>
          <a className="button" href="https://college.edu.kg/admissions">
            Поступить
          </a>
        </div>
      </section>

      <section className="stats">
        {stats.map((stat) => (
          <Card key={stat.id} title={stat.value} subtitle={stat.text} />
        ))}
      </section>

      <section className="section">
        <h2>Почему стоит учиться здесь</h2>
        <div className="cards">
          {reasons.map((reason) => (
            <Card key={reason.id} title={reason.title} subtitle={reason.text} />
          ))}
        </div>
        <Link to="/about" className="more">
          Подробнее о направлении →
        </Link>
      </section>

      <section className="section try">
        <div>
          <h2>Так выглядит первая программа</h2>
          <p>
            На первом семестре студенты пишут такие программы на Python. Не
            уверен, что тебе это подойдёт? Пройди короткий тест.
          </p>
          <Link to="/quiz" className="button-blue">
            Пройти тест
          </Link>
        </div>
        <Terminal />
      </section>
    </>
  )
}

export default Home

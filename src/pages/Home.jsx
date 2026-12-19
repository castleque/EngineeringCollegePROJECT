import { Link } from 'react-router'
import Logo from '../components/Logo.jsx'
import Card from '../components/Card.jsx'
import Terminal from '../components/Terminal.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import AdmissionFlow from '../components/AdmissionFlow.jsx'
import { stats, admissionSteps } from '../data/direction.js'
import { programs } from '../data/programs.js'

function Home() {
  return (
    <>
      <title>Программная инженерия | Инженерный колледж E|C</title>
      <section className="hero">
        <Logo className="hero-logo" />
        <div className="hero-content">
          <p className="hero-label">Программная инженерия</p>
          <h1>От первой строки кода до первой работы</h1>
          <p>Три года, шесть семестров, 70% практики в Инженерном колледже.</p>
          <Link className="button" to="/contacts">
            Поступить
          </Link>
        </div>
      </section>

      <section className="stats">
        {stats.map((stat) => (
          <Card key={stat.id} title={stat.value} subtitle={stat.text} />
        ))}
      </section>

      <section className="section">
        <h2>Наши направления</h2>
        <div className="programs">
          {programs.map((program) => (
            <ProgramCard
              key={program.id}
              id={program.id}
              title={program.title}
              image={program.image}
              short={program.short}
            />
          ))}
        </div>
      </section>

      <section className="section admission" id="admission">
        <h2>Четыре шага к поступлению</h2>
        <p className="admission-lead">
          Решение за 7 дней. Приём заявок до 15 июля, 120 мест в наборе 2026
          года, учёба начинается 1 сентября.
        </p>
        <AdmissionFlow steps={admissionSteps} />
        <div className="admission-actions">
          <a className="button" href="https://college.edu.kg/admissions">
            Подать заявку на сайте колледжа
          </a>
          <Link to="/contacts" className="admission-link">
            Задать вопрос приёмной комиссии
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Шаги подробно</h2>
        <ol className="step-details">
          {admissionSteps.map((step) => (
            <li key={step.id} className="card">
              <span className="step-number">{step.id}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul>
                {step.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="section quote">
        <img
          src="/director.jpg"
          alt="Нурлан Шайдуллаев"
          width="600"
          height="694"
          loading="lazy"
        />
        <div className="quote-text">
          <p>
            «Знание без применения остаётся незавершённым. Миссия E|C — вести
            студентов от понимания к реализации, от теории к производству и от
            образования к осязаемым результатам».
          </p>
          <p className="quote-author">
            Нурлан Шайдуллаев, генеральный директор Инженерного колледжа E|C
          </p>
        </div>
      </section>

      <section className="section try">
        <div>
          <h2>Так выглядит первая программа</h2>
          <p>
            На первом семестре студенты пишут такие программы на Java. Не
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

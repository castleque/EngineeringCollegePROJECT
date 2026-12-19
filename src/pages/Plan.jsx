import Card from '../components/Card.jsx'
import Roadmap from '../components/Roadmap.jsx'

// Источник: college.edu.kg/academics/software-engineering
const planFacts = [
  { id: 1, title: '2 года', text: 'срок обучения' },
  { id: 2, title: '4 семестра', text: 'по два на каждом курсе' },
  { id: 3, title: '70%', text: 'занятий — практика' },
  { id: 4, title: 'Диплом', text: 'государственного образца' },
]

function Plan() {
  return (
    <>
      <title>Учебный план | Инженерный колледж E|C</title>
      <h1>Учебный план</h1>
      <p className="lead">
        Программа длится два года: четыре семестра, в каждом новый уровень и
        свой проект. Выбери курс и посмотри, что изучают и что умеешь в конце
        семестра.
      </p>

      <div className="cards plan-facts">
        {planFacts.map((fact) => (
          <Card key={fact.id} title={fact.title} subtitle={fact.text} />
        ))}
      </div>

      <Roadmap />

      <p className="plan-source">
        Учебный план взят с официального сайта колледжа:{' '}
        <a href="https://college.edu.kg/academics/software-engineering">
          college.edu.kg/academics/software-engineering
        </a>
      </p>
    </>
  )
}

export default Plan

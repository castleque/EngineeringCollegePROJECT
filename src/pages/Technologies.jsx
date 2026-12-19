import TechItem from '../components/TechItem.jsx'
import { technologies } from '../data/technologies.js'

function Technologies() {
  return (
    <>
      <title>Технологии | Инженерный колледж E|C</title>
      <h1>Технологии</h1>
      <p>Языки и инструменты, которые изучают на направлении, и для чего нужен каждый.</p>
      <ul className="techs">
        {technologies.map((tech) => (
          <TechItem
            key={tech.id}
            icon={tech.icon}
            name={tech.name}
            purpose={tech.purpose}
            semester={tech.semester}
          />
        ))}
      </ul>
    </>
  )
}

export default Technologies

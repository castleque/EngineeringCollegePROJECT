import Card from '../components/Card.jsx'
import { teachers } from '../data/teachers.js'

function Teachers() {
  return (
    <>
      <h1>Преподаватели</h1>
      <div className="cards">
        {teachers.map((teacher) => (
          <Card
            key={teacher.id}
            title={teacher.name}
            subtitle={teacher.subject}
          />
        ))}
      </div>
    </>
  )
}

export default Teachers
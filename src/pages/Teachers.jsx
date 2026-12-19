import TeacherCard from '../components/TeacherCard.jsx'
import { teachers } from '../data/teachers.js'

function Teachers() {
  return (
    <>
      <title>Преподаватели | Инженерный колледж E|C</title>
      <h1>Преподаватели</h1>
      <p className="lead">Кто ведёт занятия у первого курса программной инженерии.</p>
      <div className="cards">
        {teachers.map((teacher) => (
          <TeacherCard
            key={teacher.id}
            name={teacher.name}
            initials={teacher.initials}
            photo={teacher.photo}
            subjects={teacher.subjects}
            about={teacher.about}
          />
        ))}
      </div>
    </>
  )
}

export default Teachers

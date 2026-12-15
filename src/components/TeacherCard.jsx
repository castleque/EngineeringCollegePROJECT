function TeacherCard({ name, initials, subjects, about }) {
  return (
    <article className="card teacher">
      {/* TODO: заменить на реальные данные — фото преподавателя */}
      <div className="avatar" aria-hidden="true">
        {initials}
      </div>
      <h2>{name}</h2>
      <ul className="teacher-subjects">
        {subjects.map((subject) => (
          <li key={subject} className="tag">
            {subject}
          </li>
        ))}
      </ul>
      <p>{about}</p>
    </article>
  )
}

export default TeacherCard

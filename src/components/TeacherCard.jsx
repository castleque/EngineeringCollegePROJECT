function TeacherCard({ name, initials, photo, subjects, about }) {
  return (
    <article className="card teacher">
      {/* Если фото нет, показываем инициалы */}
      {photo ? (
        <img className="avatar" src={photo} alt={name} width="96" height="96" loading="lazy" />
      ) : (
        <div className="avatar" aria-hidden="true">
          {initials}
        </div>
      )}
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

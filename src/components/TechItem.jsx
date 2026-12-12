function TechItem({ icon: Icon, name, purpose, semester }) {
  return (
    <li className="tech">
      <span className="tech-icon">
        <Icon size={26} aria-hidden="true" />
      </span>
      <h2>{name}</h2>
      <p>{purpose}</p>
      <span className="tech-semester">{semester} семестр</span>
    </li>
  )
}

export default TechItem

import { NavLink } from 'react-router'

function Header({ title, college }) {
  return (
    <header className="header">
      <div className="brand">
        <strong>{title}</strong>
        <span>{college}</span>
      </div>
      <nav className="menu">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/about">О направлении</NavLink>
        <NavLink to="/teachers">Преподаватели</NavLink>
      </nav>
    </header>
  )
}

export default Header

import { Link, NavLink } from 'react-router'
import Logo from './Logo.jsx'

function Header({ title }) {
  return (
    <header className="header">
      <Link to="/" className="brand">
        <span className="brand-icon">
          <Logo className="brand-logo" />
        </span>
        <strong>{title}</strong>
      </Link>
      <nav className="menu">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/about">О направлении</NavLink>
        <NavLink to="/plan">Учебный план</NavLink>
        <NavLink to="/technologies">Технологии</NavLink>
        <NavLink to="/teachers">Преподаватели</NavLink>
      </nav>
    </header>
  )
}

export default Header

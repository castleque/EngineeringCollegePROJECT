import { NavLink } from 'react-router'

function Header({ title, college }) {
  return (
    <header>
      <strong>{title}</strong>
      <span>{college}</span>
      <nav>
  <NavLink to="/">Главная</NavLink>
  <NavLink to="/about">О направлении</NavLink>
</nav>
    </header>
  )
}

export default Header

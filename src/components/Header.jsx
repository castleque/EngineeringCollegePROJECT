import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { links } from '../data/links.js'

function Header({ title }) {
  // На телефоне меню открывается кнопкой-бургером
  const [open, setOpen] = useState(false)

  // Открытое меню закрывается клавишей Escape
  useEffect(() => {
    if (!open) return
    function handleKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open])

  return (
    <header className="header">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-icon">
          <Logo className="brand-logo" />
        </span>
        <strong>{title}</strong>
      </Link>

      <button
        type="button"
        className="burger"
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>

      <nav className={open ? 'menu open' : 'menu'}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header

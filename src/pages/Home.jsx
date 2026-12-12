import Logo from '../components/Logo.jsx'

function Home() {
  return (
    <section className="hero">
      <Logo className="hero-logo" />
      <div className="hero-content">
        <p className="hero-label">Программная инженерия</p>
        <h1>От первой строки кода до первой работы</h1>
        <p>Два года, четыре семестра, 70% практики в Инженерном колледже.</p>
        <a className="button" href="https://college.edu.kg/admissions">
          Поступить
        </a>
      </div>
    </section>
  )
}

export default Home

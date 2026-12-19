import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="not-found">
      <title>Страница не найдена | Инженерный колледж E|C</title>
      <h1>404: такой страницы нет</h1>
      <p className="lead">Возможно, адрес набран с ошибкой или страницу убрали.</p>
      <Link to="/" className="button-blue">
        На главную
      </Link>
    </section>
  )
}

export default NotFound

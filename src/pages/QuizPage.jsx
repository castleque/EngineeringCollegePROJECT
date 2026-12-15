import Quiz from '../components/Quiz.jsx'

function QuizPage() {
  return (
    <>
      <h1>Подходит ли тебе программирование?</h1>
      <p className="lead">Семь коротких вопросов. Выбирай ответ, который больше похож на тебя.</p>
      <Quiz />
    </>
  )
}

export default QuizPage

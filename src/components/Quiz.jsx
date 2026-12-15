import { useState } from 'react'
import { questions, results } from '../data/quiz.js'

function Quiz() {
  // Номер текущего вопроса и сумма баллов
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)

  const finished = current === questions.length

  function handleAnswer(points) {
    setScore(score + points)
    setCurrent(current + 1)
  }

  function restart() {
    setCurrent(0)
    setScore(0)
  }

  if (finished) {
    // Берём первый результат, для которого хватает баллов
    const result = results.find((item) => score >= item.min)

    return (
      <section className="quiz">
        <p className="quiz-step">Результат: {score} из {questions.length * 2}</p>
        <h2>{result.title}</h2>
        <p>{result.text}</p>
        <button type="button" className="button-blue" onClick={restart}>
          Пройти ещё раз
        </button>
      </section>
    )
  }

  const question = questions[current]

  return (
    <section className="quiz">
      <p className="quiz-step">
        Вопрос {current + 1} из {questions.length}
      </p>
      <div className="quiz-progress">
        <span style={{ width: `${(current / questions.length) * 100}%` }}></span>
      </div>
      <h2>{question.text}</h2>
      <div className="quiz-answers">
        {question.answers.map((answer) => (
          <button key={answer.text} type="button" onClick={() => handleAnswer(answer.points)}>
            {answer.text}
          </button>
        ))}
      </div>
    </section>
  )
}

export default Quiz

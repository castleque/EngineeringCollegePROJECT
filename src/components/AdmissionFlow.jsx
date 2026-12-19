import { useEffect, useState } from 'react'
import { FileText, Flag, GraduationCap, PenLine, UserRound } from 'lucide-react'

const icons = [UserRound, PenLine, FileText, GraduationCap]

// Анимированная схема поступления: шаги загораются по очереди, как гифка.
// Если в системе выключена анимация, сразу показываем все шаги.
function AdmissionFlow({ steps }) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  // active: сколько кружков горит (последний — финиш); на финише держим одну паузу
  const [active, setActive] = useState(reduceMotion ? steps.length + 1 : 0)

  useEffect(() => {
    if (reduceMotion) {
      return
    }
    const timer = setInterval(() => {
      setActive((current) => (current >= steps.length + 2 ? 0 : current + 1))
    }, 1300)
    return () => clearInterval(timer)
  }, [reduceMotion, steps.length])

  // линия доходит до последнего горящего кружка
  const done = Math.min(Math.max(active - 1, 0), steps.length)

  return (
    <div className="flow" aria-hidden="true">
      <div className="flow-track">
        <div
          className="flow-progress"
          style={{ '--done': done / steps.length }}
        />
      </div>
      <ol className="flow-steps">
        {steps.map((step, index) => {
          const Icon = icons[index]
          return (
            <li
              key={step.id}
              className={index < active ? 'flow-step is-on' : 'flow-step'}
            >
              <span className="flow-dot">
                <Icon size={24} />
              </span>
              <strong>{step.title}</strong>
              <span>{step.short}</span>
            </li>
          )
        })}
        <li
          className={
            active > steps.length
              ? 'flow-step flow-finish is-on'
              : 'flow-step flow-finish'
          }
        >
          <span className="flow-dot">
            <Flag size={24} />
          </span>
          <strong>Ты — студент E|C</strong>
          <span>Решение за 7 дней</span>
        </li>
      </ol>
    </div>
  )
}

export default AdmissionFlow

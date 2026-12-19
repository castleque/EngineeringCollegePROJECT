import { useEffect, useState } from 'react'
import { Check, MousePointer2, Phone } from 'lucide-react'

// Сколько миллисекунд показывается каждый шаг туториала
const STEP_TIMES = [8000, 6500, 6500, 6000]

// Сцена 1: человек нажимает «Подать заявку» и заполняет форму
function ApplyScene() {
  return (
    <div className="tour-window">
      <div className="tour-bar">
        <span />
        <span />
        <span />
        <em>college.edu.kg/admissions</em>
      </div>
      {/* Сначала страница с кнопкой: курсор нажимает её, и открывается форма */}
      <div className="tour-landing">
        <strong>Поступление 2026</strong>
        <span>Приём заявок до 15 июля</span>
        <span className="tour-apply">Подать заявку</span>
      </div>
      <div className="tour-form">
        <p className="tour-field-label">Имя</p>
        <p className="tour-field">
          <span className="tour-type tour-type-1">Айбек Асанов</span>
        </p>
        <p className="tour-field-label">Телефон</p>
        <p className="tour-field">
          <span className="tour-type tour-type-2">+996 555 12 34 56</span>
        </p>
        <p className="tour-field-label">Направление</p>
        <p className="tour-field">
          <span className="tour-type tour-type-3">Программная инженерия</span>
        </p>
        <p className="tour-send">Отправить заявку</p>
        <p className="tour-toast">
          <Check size={16} /> Заявка отправлена
        </p>
      </div>
      <MousePointer2 className="tour-cursor" size={28} />
    </div>
  )
}

// Сцена 2: звонит приёмная комиссия и приглашает на экзамены
function CallScene() {
  return (
    <div className="tour-call">
      <div className="tour-phone">
        <span className="tour-ring">
          <Phone size={28} />
        </span>
        <strong>Приёмная комиссия E|C</strong>
        <span className="tour-call-state">Входящий звонок…</span>
        <p className="tour-bubble">
          Здравствуйте! Приглашаем вас на вступительные экзамены.
        </p>
        <ul className="tour-checks">
          <li>
            <Check size={16} /> Математика
          </li>
          <li>
            <Check size={16} /> Английский язык
          </li>
          <li>
            <Check size={16} /> Эссе
          </li>
        </ul>
      </div>
    </div>
  )
}

// Сцена 3: документы отмечаются по одному
function DocsScene({ details }) {
  return (
    <div className="tour-window tour-docs">
      <p className="tour-docs-title">Мои документы</p>
      <ul className="tour-checks">
        {details.map((item) => (
          <li key={item}>
            <Check size={16} /> {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

// Сцена 4: подпись договора и «ты — студент»
function EnrollScene() {
  return (
    <div className="tour-window tour-enroll">
      <p className="tour-docs-title">Договор об обучении</p>
      <span className="tour-line" />
      <span className="tour-line" />
      <span className="tour-line tour-line-short" />
      <svg className="tour-sign" viewBox="0 0 200 60">
        <path d="M5 45 C 30 5, 45 5, 50 40 S 80 55, 95 20 S 130 10, 140 40 S 180 45, 195 15" />
      </svg>
      <p className="tour-badge">Ты — студент E|C! Учёба с 1 сентября</p>
    </div>
  )
}

function AdmissionTour({ steps }) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const [active, setActive] = useState(0)

  // Шаги сменяются сами по кругу, как гифка
  useEffect(() => {
    if (reduceMotion) {
      return
    }
    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % steps.length)
    }, STEP_TIMES[active])
    return () => clearTimeout(timer)
  }, [active, reduceMotion, steps.length])

  const scenes = [
    <ApplyScene key="apply" />,
    <CallScene key="call" />,
    <DocsScene key="docs" details={steps[2].details} />,
    <EnrollScene key="enroll" />,
  ]

  return (
    <div className="tour">
      <div className="tour-screen" aria-hidden="true">
        {/* key заставляет сцену начаться заново при каждом показе */}
        <div key={active} className="tour-scene">
          {scenes[active]}
        </div>
        <div className="tour-dots">
          {steps.map((step, index) => (
            <span key={step.id} className={index === active ? 'is-on' : ''} />
          ))}
        </div>
      </div>

      <ol className="tour-steps">
        {steps.map((step, index) => (
          <li key={step.id}>
            <button
              type="button"
              className={index === active ? 'tour-step is-on' : 'tour-step'}
              aria-current={index === active ? 'step' : undefined}
              onClick={() => setActive(index)}
            >
              <span className="step-number">{step.id}</span>
              <span>
                <strong>{step.title}</strong>
                <span className="tour-step-text">{step.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default AdmissionTour

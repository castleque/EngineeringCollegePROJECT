import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Check, MousePointer2, Phone, PhoneOff } from 'lucide-react'

// Сколько миллисекунд показывается каждый шаг туториала
const STEP_TIMES = [9000, 7000, 6500, 6000]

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
      {/* Сначала подсказка: большой курсор уходит к настоящей кнопке под блоком */}
      <div className="tour-landing">
        <strong>Поступление 2026</strong>
        <span>Нажми «Подать заявку» под этим блоком</span>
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

// Сцена 2: в телефоне звонит приёмная комиссия, потом приходит сообщение
// с приглашением на экзамены
function CallScene() {
  return (
    <div className="tour-phone">
      <span className="tour-notch" />
      <p className="tour-status">
        <span>9:41</span>
        <span>5G</span>
      </p>

      <div className="tour-incoming">
        <span className="tour-avatar">E|C</span>
        <strong>Приёмная комиссия</strong>
        <span className="tour-call-state">входящий звонок…</span>
        <div className="tour-call-buttons">
          <span className="tour-decline">
            <PhoneOff size={20} />
          </span>
          <span className="tour-ring">
            <Phone size={20} />
          </span>
        </div>
      </div>

      <div className="tour-chat">
        <p className="tour-chat-title">Приёмная комиссия E|C</p>
        <p className="tour-bubble">
          Здравствуйте! Приглашаем вас на вступительные экзамены:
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
  // Куда лететь большому курсору: от экрана туториала к кнопке под блоком
  const wrapRef = useRef(null)
  const screenRef = useRef(null)
  const applyRef = useRef(null)
  const [path, setPath] = useState(null)

  useLayoutEffect(() => {
    function measure() {
      const wrap = wrapRef.current.getBoundingClientRect()
      const screen = screenRef.current.getBoundingClientRect()
      const button = applyRef.current.getBoundingClientRect()
      setPath({
        '--fx': `${screen.left + screen.width / 2 - wrap.left}px`,
        '--fy': `${screen.top + screen.height / 2 - wrap.top}px`,
        '--tx': `${button.left + button.width / 2 - wrap.left}px`,
        '--ty': `${button.top + button.height / 2 - wrap.top}px`,
      })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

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
    <div className="tour-wrap" ref={wrapRef}>
      <div className="tour">
        <div className="tour-screen" aria-hidden="true" ref={screenRef}>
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

      <div className="admission-actions">
        <a
          ref={applyRef}
          className={
            active === 0 && !reduceMotion
              ? 'button-blue tour-apply-real'
              : 'button-blue'
          }
          href="https://college.edu.kg/admissions"
        >
          Подать заявку
        </a>
        <Link to="/contacts" className="admission-link">
          Задать вопрос приёмной комиссии
        </Link>
      </div>

      {/* В первом шаге курсор показывает на настоящую кнопку «Подать заявку» */}
      {active === 0 && !reduceMotion && path && (
        <MousePointer2
          key={`pointer-${active}`}
          className="tour-pointer"
          size={36}
          style={path}
          aria-hidden="true"
        />
      )}
    </div>
  )
}

export default AdmissionTour

import { Link } from 'react-router'
import { FileText, PenLine, Send, Signature } from 'lucide-react'

const icons = [Send, PenLine, FileText, Signature]

// Четыре шага поступления: что сделать и что для этого нужно
function AdmissionSteps({ steps }) {
  return (
    <>
      <ol className="admission-steps">
        {steps.map((step, index) => {
          const Icon = icons[index]
          return (
            <li key={step.id} className="admission-step">
              <div className="admission-step-top">
                <span className="admission-step-number">{step.id}</span>
                <Icon size={28} aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul>
                {step.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>

      <div className="admission-actions">
        <a className="button-blue" href="https://college.edu.kg/admissions">
          Подать заявку
        </a>
        <Link to="/contacts" className="admission-link">
          Задать вопрос приёмной комиссии
        </Link>
      </div>
    </>
  )
}

export default AdmissionSteps

import { Link } from 'react-router'
import {
  ArrowDown,
  ArrowRight,
  Code,
  Megaphone,
  PenTool,
  ShieldCheck,
  Users,
} from 'lucide-react'

// Значок для каждого направления
const icons = {
  'software-engineering': Code,
  'cyber-security': ShieldCheck,
  management: Users,
  design: PenTool,
  marketing: Megaphone,
}

// Большой блок направления: картинка с одной стороны, текст с другой
function ProgramRow({ id, number, en, title, image, summary, tags }) {
  const Icon = icons[id]

  return (
    <article className="program-row">
      <img src={image} alt="" width="900" height="600" loading="lazy" />
      <div className="program-row-text">
        <p className="program-label">
          <span className="program-icon">
            <Icon size={20} aria-hidden="true" />
          </span>
          {String(number).padStart(2, '0')} · {en}
        </p>
        <h2>{title}</h2>
        <p className="program-summary">{summary}</p>
        <ul className="program-tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="program-actions">
          <Link to={`/programs/${id}`} className="button-blue">
            Подробнее о программе <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to={`/programs/${id}#plan`} className="program-plan-link">
            Учебный план <ArrowDown size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProgramRow

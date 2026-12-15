import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={open ? 'faq-item open' : 'faq-item'}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {question}
        <ChevronDown size={22} aria-hidden="true" />
      </button>
      {open && <p>{answer}</p>}
    </div>
  )
}

export default FaqItem

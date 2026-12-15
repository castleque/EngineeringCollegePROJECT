import { useState } from 'react'

const emptyForm = { name: '', email: '', phone: '', message: '' }

// Проверяет поля и возвращает объект с текстами ошибок
function validate(form) {
  const errors = {}

  if (form.name.trim() === '') {
    errors.name = 'Введите имя'
  }

  if (form.email.trim() === '') {
    errors.email = 'Введите email'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Email должен быть вида name@mail.com'
  }

  const digits = form.phone.replace(/\D/g, '')
  if (form.phone.trim() === '') {
    errors.phone = 'Введите телефон'
  } else if (!/^\+?[\d\s()-]+$/.test(form.phone) || digits.length < 9 || digits.length > 12) {
    errors.phone = 'Телефон должен быть вида +996 555 12 34 56'
  }

  if (form.message.trim().length < 10) {
    errors.message = 'Напишите вопрос, хотя бы 10 символов'
  }

  return errors
}

function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate(form)
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // TODO: заменить на реальные данные — отправка вопроса на сервер колледжа
      setSent(true)
      setForm(emptyForm)
    }
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <h3>Спасибо, вопрос отправлен!</h3>
        <p>Мы ответим на указанный email.</p>
        <button type="button" className="button-blue" onClick={() => setSent(false)}>
          Задать ещё вопрос
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Имя
        <input name="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>

      <label>
        Телефон
        <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+996 555 12 34 56" aria-invalid={Boolean(errors.phone)} />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </label>

      <label>
        Вопрос
        <textarea name="message" rows="5" value={form.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} />
        {errors.message && <span className="error">{errors.message}</span>}
      </label>

      <button type="submit" className="button-blue">
        Отправить
      </button>
    </form>
  )
}

export default ContactForm

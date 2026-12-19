import ContactForm from '../components/ContactForm.jsx'
import FaqItem from '../components/FaqItem.jsx'
import { faq } from '../data/faq.js'

function Contacts() {
  return (
    <>
      <title>Контакты | Инженерный колледж E|C</title>
      <h1>Контакты</h1>

      <div className="contacts">
        <section className="card">
          {/* Источник: college.edu.kg */}
          <h2>Как нас найти</h2>
          <p>г. Бишкек, ул. Сухэ-Батора, 23 и ул. Саякбая Каралаева, 7а/1</p>
          <p>Пн–Пт: 9:00–17:00, сб–вс: выходной</p>
          <p>
            Телефон и WhatsApp: <a href="tel:+996226142222">+996 226 14 22 22</a>
          </p>
          <p>
            Приёмная комиссия: <a href="tel:+996501990550">0501 990 550</a>,{' '}
            <a href="tel:+996755990550">0755 990 550</a>
          </p>
          <p>
            Email: <a href="mailto:info@college.edu.kg">info@college.edu.kg</a>
          </p>
          <p>
            Instagram:{' '}
            <a href="https://www.instagram.com/engineering.college.la">@engineering.college.la</a>
          </p>
          <iframe
            className="map"
            title="Карта: Бишкек, улица Сухэ-Батора, 23"
            src="https://www.google.com/maps?q=Бишкек,+улица+Сухэ-Батора,+23&output=embed"
            loading="lazy"
          ></iframe>
        </section>

        <section className="card">
          <h2>Задать вопрос</h2>
          <ContactForm />
        </section>
      </div>

      <section className="section">
        <h2>Частые вопросы</h2>
        <div className="faq">
          {faq.map((item) => (
            <FaqItem key={item.id} question={item.question} answer={item.answer} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Contacts

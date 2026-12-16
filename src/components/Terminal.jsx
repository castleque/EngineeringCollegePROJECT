import { useEffect, useState } from 'react'

// Текст, который «печатается» в терминале
const code = `$ cat Hello.java
class Hello {
  public static void main(String[] args) {
    System.out.println("Привет!");
  }
}
$ java Hello.java
Привет!
$ `

function Terminal() {
  // Если в системе отключена анимация, сразу показываем весь текст
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Сколько символов уже напечатано
  const [count, setCount] = useState(reduceMotion ? code.length : 0)

  useEffect(() => {
    if (reduceMotion) {
      return
    }

    // Каждые 60 мс добавляем ещё один символ
    const timer = setInterval(() => {
      setCount((previous) => {
        if (previous >= code.length) {
          clearInterval(timer)
          return previous
        }
        return previous + 1
      })
    }, 60)

    // Когда уходим со страницы, останавливаем таймер
    return () => clearInterval(timer)
  }, [reduceMotion])

  return (
    <div className="terminal" aria-label="Пример кода на Java">
      <div className="terminal-top">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <pre>
        <code>{code.slice(0, count)}</code>
        <span className="cursor" aria-hidden="true"></span>
      </pre>
    </div>
  )
}

export default Terminal

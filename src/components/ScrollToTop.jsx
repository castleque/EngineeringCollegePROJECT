import { useEffect } from 'react'
import { useLocation } from 'react-router'

// При переходе на другую страницу показываем её с самого верха.
// Если в адресе есть #якорь, браузер сам прокрутит к нужному блоку.
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

export default ScrollToTop

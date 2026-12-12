import { Routes, Route } from 'react-router'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import Footer from './components/Footer.jsx'
import Teachers from './pages/Teachers.jsx'

function App() {
  return (
    <>
      <Header title="Программная инженерия" college="Инженерный колледж" />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/teachers" element={<Teachers />} />
        </Routes>
      </main>
      <Footer text="Инженерный колледж, направление «Программная инженерия»" />
    </>
  )
}

export default App
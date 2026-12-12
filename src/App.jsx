import { Routes, Route } from 'react-router'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import Footer from './components/Footer.jsx'
import Plan from './pages/Plan.jsx'
import Technologies from './pages/Technologies.jsx'
import Teachers from './pages/Teachers.jsx'

function App() {
  return (
    <>
      <Header title="Engineering College" />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer text="Инженерный колледж, направление «Программная инженерия»" />
    </>
  )
}

export default App
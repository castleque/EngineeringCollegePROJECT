import { Routes, Route } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Plan from './pages/Plan.jsx'
import Technologies from './pages/Technologies.jsx'
import Teachers from './pages/Teachers.jsx'
import Career from './pages/Career.jsx'
import Projects from './pages/Projects.jsx'
import News from './pages/News.jsx'
import NewsDetail from './pages/NewsDetail.jsx'
import ProgramPage from './pages/ProgramPage.jsx'
import Contacts from './pages/Contacts.jsx'
import QuizPage from './pages/QuizPage.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <>
      <ScrollToTop />
      <Header title="Engineering College" />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/career" element={<Career />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/programs/:id" element={<ProgramPage />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer text="Инженерный колледж, направление «Программная инженерия»" />
    </>
  )
}

export default App

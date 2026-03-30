
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Agency from './pages/Agency'
import Projects from './pages/Projects'
import NavBar from './components/navigaions/NavBar'
import FullScreenNav from './components/navigaions/FullScreenNav'

const App = () => {
  return (
    <>
    <FullScreenNav />
    <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agency" element={<Agency />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </>
  )
}

export default App
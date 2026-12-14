import { BrowserRouter, Routes, Route } from 'react-router'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Stickynote from './pages/Stickynote'

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Stickynote" element={<Stickynote />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
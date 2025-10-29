import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import ListingsPage from './pages/ListingsPage'
import './App.css'

function App() {


  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex-1 pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ventas" element={<ListingsPage mode="ventas" />} />
          <Route path="/alquileres" element={<ListingsPage mode="alquileres" />} />
          <Route path="/emprendimientos" element={<ListingsPage mode="emprendimientos" />} />
          <Route path="/construccion" element={<ListingsPage mode="construccion" />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App

import Footer from './components/Footer'
import NavBar from './components/NavBar'
import './index.css'
import Home from './pages/Home'
import Products from './pages/products'
import { Routes, Route } from "react-router-dom";
import Register from './pages/Register'

function App() {
 
  return (
    <>
      <NavBar />
      <Routes>
      <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

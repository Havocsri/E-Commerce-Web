import Footer from './components/Footer'
import NavBar from './components/NavBar'
import './index.css'
import Home from './pages/Home'
import Products from './pages/products'
import { Routes, Route } from "react-router-dom";

function App() {
 
  return (
    <>
      <NavBar />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

import Footer from './components/Footer'
import NavBar from './components/NavBar'
import './index.css'
import Home from './pages/Home'
import Products from './pages/products'
import { Routes, Route } from "react-router-dom";
import Register from './pages/Register'
import Login from './pages/Login'
import Categories from './pages/Categories'

function App() {
 
  return (
    <>
      <NavBar />
      <Routes>
      <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

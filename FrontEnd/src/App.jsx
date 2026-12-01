import Footer from './components/Footer'
import NavBar from './components/NavBar'
import './index.css'
import Home from './pages/Home'
import Products from './pages/products'
import { Routes, Route } from "react-router-dom";
import Register from './pages/Register'
import Login from './pages/Login'
import Categories from './pages/Categories'
import Cart from './pages/Cart'
import Favorites from './pages/fav'
import ScrollBar from './components/ScrollBar'

function App() {
 
  return (
    <>
      <ScrollBar />
      <NavBar />
      <Routes>
      <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App

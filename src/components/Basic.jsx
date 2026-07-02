import { Route, Routes, Navigate } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Help from '../pages/Help'
import Blog from "../pages/Blog"
import Login from "../pages/Login"

const Basic = () => {
  const isLogin = true

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100svh', background: 'var(--surface-0)' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/help' element={<Help />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/blog/:slug" element={isLogin ? <Blog /> : <Navigate to="/login" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default Basic

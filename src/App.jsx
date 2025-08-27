import { useState } from 'react'
import './App.css'
import Header from './component/Header'
import { Route, Routes } from 'react-router-dom'
import Footer from './component/Footer'
import Home from './component/Home'
import Contact from './component/Contact'
import About from './component/About'
import Github from './component/Github'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Routes>
        {/* <Route path="/" element={<Header />} /> */}

        <Route path="/" element={<Home />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/about" element={<About />} />

        <Route path='/github' element={<Github />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App

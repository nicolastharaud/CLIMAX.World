/** @jsxRuntime automatic */

import { Routes, Route } from 'react-router-dom'
import './appTheme.css'
import { Layout } from './pages/ui/Layout'
import Home from './pages/Home'
import Oligocene from './pages/Oligocene'
import Nicopal from './pages/Nicopal'
import SciCom from './pages/SciCom'
import Author from './pages/Author'
import Contact from './pages/Contact'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/oligocene" element={<Oligocene />} />
        <Route path="/nicopal" element={<Nicopal />} />
        <Route path="/sci-com" element={<SciCom />} />
        <Route path="/author" element={<Author />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}

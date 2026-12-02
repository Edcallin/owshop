import { Routes, Route } from 'react-router'
import Marketplace from './pages/Marketplace'
import Toys from './pages/Toys'
import PopMart from './pages/PopMart'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Marketplace />} />
      <Route path="/toys" element={<Toys />} />
      <Route path="/popmart" element={<PopMart />} />
      <Route path="*" element={<Marketplace />} />
    </Routes>
  )
}

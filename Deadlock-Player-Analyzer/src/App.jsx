import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage.jsx'
import { PlayerPage } from './pages/PlayerPage.jsx'
import { Rem } from './components/Rem.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Rem />
      <Routes>
        <Route path="/player" element={<PlayerPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

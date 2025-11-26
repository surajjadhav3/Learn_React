import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import ServiceDetails from './pages/ServiceDetails/ServiceDetails'
import Albums from './pages/Albums/Albums'
import AlbumDetails from './pages/AlbumDetails/AlbumDetails'
import Contact from './pages/Contact/Contact'
import GetQuote from './pages/GetQuote/GetQuote'
import About from './pages/About/About'
import Team from './pages/Team/Team'
import FAQ from './pages/FAQ/FAQ'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services/:slug" element={<ServiceDetails />} />
      <Route path="/albums" element={<Albums />} />
      <Route path="/album/:id" element={<AlbumDetails />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/get-quote" element={<GetQuote />} />
      <Route path="/about" element={<About />} />
      <Route path="/team" element={<Team />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  )
}

export default AppRoutes


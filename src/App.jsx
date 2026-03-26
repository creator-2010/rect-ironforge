import Hero from './components/Hero'
import Features from './components/Features'
import Program from './components/Program'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Hero />
      <Features />
      <Program />
      <Testimonials />
      <Pricing />
      <Footer />
    </div>
  )
}

export default App

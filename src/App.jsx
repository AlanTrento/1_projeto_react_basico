// App.jsx é o componente RAIZ do projeto.
// Ele apenas ORQUESTRA (organiza) os componentes filhos na ordem da página.

import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import TestimonialsSection from './components/TestimonialsSection'
import PricingSection from './components/PricingSection'
import FaqSection from './components/FaqSection'
import FooterSection from './components/FooterSection'

function App() {
  // Toda função componente retorna JSX (HTML dentro do JavaScript)
  return (
    <>
    <Navbar />

    <section id="recursos" className="relative min-h-screen flex items-start justify-center bg-gray-950 overflow-x-hidden pt-28 sm:pt-40">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-gray-950 to-gray-950" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      <div className="relative z-10 px-8 sm:px-4 max-w-6xl mx-auto w-full">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
      </div>
    </section>

    <PricingSection />
    <FaqSection />
    <FooterSection />
    </>
  )
}

export default App
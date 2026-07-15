import { motion } from 'framer-motion'
import { heroFeatures } from '../data/features'
import FeatureCard from './FeatureCard'

export default function HeroSection() {
  return (<>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h1 className="text-xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-center sm:text-left">
          <span className="text-white">Acelere sua presença online</span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            com um landing simples e eficaz
          </span>
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        className="mt-3 sm:mt-6 text-xs sm:text-lg text-gray-400 leading-relaxed text-center sm:text-left max-w-4xl"
      >
        Transforme visitantes em clientes com páginas otimizadas para conversão.
        <br />
        Design moderno e performance de ponta — sem complicação.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4"
      >
        <a
          href="#precos"
          className="px-5 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg sm:rounded-xl hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105 transition-all duration-300 text-sm sm:text-base"
        >
          Começar agora
        </a>
        <a
          href="#recursos"
          className="px-5 py-3 sm:px-8 sm:py-4 text-gray-300 font-semibold rounded-lg sm:rounded-xl border border-gray-700 hover:border-purple-500 hover:text-purple-400 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 text-sm sm:text-base"
        >
          Ver recursos
        </a>
      </motion.div>

      <div className="mt-8 sm:mt-20 grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-6">
        {heroFeatures.map((f) => (
          <FeatureCard key={f.title} {...f} variant="hero" />
        ))}
      </div>
    </>
  )
}

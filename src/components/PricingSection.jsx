import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { fadeInUp, fadeInLeft, fadeInRight } from '../data/animations'
import { pricing } from '../data/pricing'

function CheckIcon() {
  return (
    <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
      <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
      </svg>
    </div>
  )
}

export default function PricingSection() {
  return (
    <section id="precos" className="relative bg-gray-950 py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-gray-950 to-gray-950" />
      <div className="relative z-10 px-8 sm:px-4 max-w-6xl mx-auto w-full">
        <motion.div {...fadeInUp} className="text-center mb-12 sm:mb-16">
          <h2 className="text-xl sm:text-4xl font-bold text-white">{pricing.title}</h2>
          <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400 max-w-2xl mx-auto">
            {pricing.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div {...fadeInLeft}>
            <h3 className="text-lg sm:text-2xl font-bold text-white mb-6">
              Incluso no plano:
            </h3>
            <ul className="space-y-4">
              {pricing.features.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckIcon />
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeInRight}>
            <div className="bg-gray-900/80 border border-purple-500/30 rounded-2xl p-6 sm:p-8 shadow-xl shadow-purple-500/10 hover:border-purple-500/60 transition-all duration-300">
              <div className="flex items-center gap-2 text-yellow-400 mb-4">
                <Clock size={18} />
                <span className="text-sm font-semibold uppercase tracking-wider">{pricing.badge}</span>
              </div>

              <div className="mb-6">
                <span className="text-5xl sm:text-6xl font-bold text-white">{pricing.price}</span>
                <span className="text-gray-400 text-lg ml-1">{pricing.cents}</span>
              </div>

              <p className="text-gray-400 text-sm mb-6">{pricing.tag}</p>

              <a
                href="#"
                className="block w-full py-3 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-center rounded-xl hover:shadow-lg hover:shadow-purple-500/25 hover:scale-[1.02] transition-all duration-300 text-sm sm:text-base"
              >
                Comprar agora
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

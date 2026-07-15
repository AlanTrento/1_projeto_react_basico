import { motion } from 'framer-motion'
import { fadeInUp, staggerItem } from '../data/animations'
import { faqItems } from '../data/faq'

const cardClass =
  'bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 hover:border-purple-500/30 transition-colors'

export default function FaqSection() {
  return (
    <section id="faq" className="bg-gray-950 py-16 sm:py-20">
      <div className="px-8 sm:px-4 max-w-3xl mx-auto w-full">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-xl sm:text-4xl font-bold text-white">FAQ</h2>
          <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400">
            Perguntas frequentes sobre nossa plataforma.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqItems.map((item, i) => (           // Dados vem do arquivo data/faq.js
            <motion.div key={i} {...staggerItem(i * 0.1)} className={cardClass}>
              {/* staggerItem(i * 0.1) = cada card aparece com delay crescente (0s, 0.1s, 0.2s...) */}
              <h3 className="text-white font-semibold text-sm sm:text-base mb-2">{item.q}</h3>
              <p className="text-gray-400 text-xs sm:text-sm">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

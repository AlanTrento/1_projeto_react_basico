import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { fadeInUp } from '../data/animations'
import { testimonials } from '../data/testimonials'

// Componente auxiliar interno que renderiza estrelas (preenchidas + vazias)
function Stars({ count }) {
  return (
    <div className="flex gap-px mb-1.5">
      {Array.from({ length: count }).map((_, s) => (
        <Star key={s} size={10} className="text-yellow-400 fill-yellow-400" />
      ))}
      {Array.from({ length: 5 - count }).map((_, s) => (
        <Star key={s} size={10} className="text-gray-600" />
      ))}
    </div>
  )
}

const cardClass =
  'w-[130px] sm:w-[170px] aspect-square bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2.5 sm:p-3 hover:border-purple-500/50 transition-colors shrink-0 flex flex-col justify-between'

export default function TestimonialsSection() {
  return (
    <div id="depoimentos" className="mt-10 sm:mt-16">
      {/* {...fadeInUp} espalha as props de animacao (initial, whileInView, viewport, transition) */}
      <motion.div {...fadeInUp} className="text-center mb-6 sm:mb-12">
        <h2 className="text-xl sm:text-4xl font-bold text-white">
          Quem usou aprovou
        </h2>
        <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400">
          Veja o que nossos clientes estao falando.
        </p>
      </motion.div>

      <div
        className="overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 1%, black 99%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 1%, black 99%, transparent 100%)',
        }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -1200 }}
          dragElastic={0.1}
          className="flex gap-2 sm:gap-3 cursor-grab active:cursor-grabbing py-2 sm:py-3"
        >
          {testimonials.map((depo, i) => (      // .map() transforma array em JSX
            <div key={i} className={cardClass}> {/* key obrigatoria em listas para o React otimizar renderizacao */}
              <div>
                <Stars count={depo.stars} />
                <p className="text-gray-300 text-[13px] sm:text-[15px] leading-tight">
                  &ldquo;{depo.text}&rdquo;
                </p>
              </div>
              <div className="mt-auto">
                <p className="text-white font-semibold text-[10px] sm:text-[11px]">{depo.name}</p>
                <p className="text-gray-500 text-[8px] sm:text-[9px]">{depo.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

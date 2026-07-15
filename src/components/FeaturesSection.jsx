import { motion } from 'framer-motion'
import { fadeInUp } from '../data/animations'
import { extraFeatures } from '../data/features'
import FeatureCard from './FeatureCard'

export default function FeaturesSection() {
  return (
    <>
      <motion.div {...fadeInUp} className="mt-10 sm:mt-32 text-center">
        <h2 className="text-xl sm:text-4xl font-bold text-white">
          Tudo que você precisa
        </h2>
        <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400 max-w-2xl mx-auto">
          Ferramentas completas para criar e gerenciar suas landing pages com excelência.
        </p>
      </motion.div>

      <div className="mt-6 sm:mt-12 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-5">
        {extraFeatures.map((f) => (
          <FeatureCard key={f.title} {...f} variant="extra" />
        ))}
      </div>
    </>
  )
}

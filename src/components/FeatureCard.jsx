// Objetos com variantes de classes Tailwind para evitar repeticao
const baseCard =
  'bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 transition-all duration-300'

const variants = {
  hero: `${baseCard} rounded-lg sm:rounded-2xl p-3 sm:p-6`,
  extra: `${baseCard} rounded-lg sm:rounded-xl p-2 sm:p-5`,
}

const iconWrap = {
  hero: 'w-6 h-6 sm:w-10 sm:h-10 bg-purple-500/10 rounded-lg',
  extra: 'w-5 h-5 sm:w-9 sm:h-9 bg-purple-500/10 rounded-lg',
}

// Props: parametros que um componente recebe do pai
// { icon: Icon } renomeia a prop "icon" para "Icon" (como componente React)
// variant = 'hero' define um valor padrao se nao for passado
export default function FeatureCard({ icon: Icon, title, desc, variant = 'hero' }) {
  return (
    <div className={variants[variant]}>
      <div className={`flex items-center gap-2 sm:gap-3 mb-0.5 sm:mb-2`}>
        <div className={`${iconWrap[variant]} flex items-center justify-center shrink-0`}>
          <Icon className="text-purple-400" size={variant === 'hero' ? 12 : 10} />
        </div>
        <h3 className={`font-semibold text-white ${variant === 'hero' ? 'text-xs sm:text-xl' : 'text-[10px] sm:text-base'}`}>
          {title}
        </h3>
      </div>
      <p className={`text-gray-400 ${variant === 'hero' ? 'text-[10px] sm:text-sm leading-relaxed' : 'text-[9px] sm:text-xs'}`}>
        {desc}
      </p>
    </div>
  )
}

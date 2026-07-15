import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/navLinks'

// Classes Tailwind repetidas viram constantes (DRY - Don't Repeat Yourself)
const linkClass = "text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
const mobileLinkClass = "flex items-center gap-3 text-gray-300 hover:text-white hover:bg-gray-800 px-4 py-3 rounded-lg transition-colors duration-200"

export default function Navbar() {
  // useState = hook que cria um estado reativo.
  // [valor, funcaoParaAtualizar] = useState(valorInicial)
  // Quando o estado muda, o componente renderiza novamente na tela.
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)} // Inverte o estado ao clicar
                className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-gray-800 transition-colors"
                aria-label="Abrir menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />} {/* Renderiza��o condicional: se isOpen � true mostra X, sen�o Menu */}
              </button>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Logo
            </span>
          </div>

          {/* DESKTOP: menu vis�vel apenas em telas md pra cima (hidden md:flex) */}
          <div className="hidden md:flex items-center gap-8 ml-auto">
            {navLinks.map((link) => (                    // .map() percorre o array e renderiza um <a> pra cada item
              <a key={link.name} href={link.href} className={linkClass}>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE: menu s� aparece quando isOpen � true */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-800 bg-gray-950/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}        // Fecha o menu ap�s clicar
                  className={mobileLinkClass}
                >
                  <link.icon size={18} />
                  <span className="font-medium">{link.name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

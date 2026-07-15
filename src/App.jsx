import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles, MessageCircle, DollarSign, HelpCircle, Zap, Shield, TrendingUp, Smartphone, Search, BarChart3, Puzzle, Headphones, Palette, Star, Clock } from 'lucide-react'

const navLinks = [
  { name: 'Recursos', href: '#recursos', icon: Sparkles },
  { name: 'Depoimentos', href: '#depoimentos', icon: MessageCircle },
  { name: 'Preços', href: '#precos', icon: DollarSign },
  { name: 'FAQ', href: '#faq', icon: HelpCircle },
]

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-gray-800 transition-colors"
                aria-label="Abrir menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Logo
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 ml-auto">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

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
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-gray-800 px-4 py-3 rounded-lg transition-colors duration-200"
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

    <section id="recursos" className="relative min-h-screen flex items-start justify-center bg-gray-950 overflow-x-hidden pt-28 sm:pt-40">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-gray-950 to-gray-950" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 px-8 sm:px-4 max-w-6xl mx-auto w-full">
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
          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-2xl p-3 sm:p-6 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-2 sm:gap-3 mb-0.5 sm:mb-2">
              <div className="w-6 h-6 sm:w-10 sm:h-10 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Zap className="text-purple-400" size={12} />
              </div>
              <h3 className="text-xs sm:text-xl font-semibold text-white">Velocidade</h3>
            </div>
            <p className="text-gray-400 text-[10px] sm:text-sm leading-relaxed">
              Sites ultrarrápidos que carregam em instantes.
            </p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-2xl p-3 sm:p-6 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-2 sm:gap-3 mb-0.5 sm:mb-2">
              <div className="w-6 h-6 sm:w-10 sm:h-10 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Shield className="text-purple-400" size={12} />
              </div>
              <h3 className="text-xs sm:text-xl font-semibold text-white">Segurança</h3>
            </div>
            <p className="text-gray-400 text-[10px] sm:text-sm leading-relaxed">
              Proteção robusta com criptografia de ponta.
            </p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-2xl p-3 sm:p-6 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-2 sm:gap-3 mb-0.5 sm:mb-2">
              <div className="w-6 h-6 sm:w-10 sm:h-10 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <TrendingUp className="text-purple-400" size={12} />
              </div>
              <h3 className="text-xs sm:text-xl font-semibold text-white">Conversão</h3>
            </div>
            <p className="text-gray-400 text-[10px] sm:text-sm leading-relaxed">
              Design estratégico e CTAs otimizados para conversão.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 sm:mt-32 text-center"
        >
          <h2 className="text-xl sm:text-4xl font-bold text-white">
            Tudo que você precisa
          </h2>
          <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Ferramentas completas para criar e gerenciar suas landing pages com excelência.
          </p>
        </motion.div>

        <div className="mt-6 sm:mt-12 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-5">
          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-5 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-1.5 sm:gap-3 mb-0.5">
              <div className="w-5 h-5 sm:w-9 sm:h-9 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Smartphone className="text-purple-400" size={10} />
              </div>
              <h3 className="text-[10px] sm:text-base font-semibold text-white">Design Responsivo</h3>
            </div>
            <p className="text-gray-400 text-[9px] sm:text-xs">Layout que se adapta a qualquer dispositivo.</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-5 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-1.5 sm:gap-3 mb-0.5">
              <div className="w-5 h-5 sm:w-9 sm:h-9 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Search className="text-purple-400" size={10} />
              </div>
              <h3 className="text-[10px] sm:text-base font-semibold text-white">SEO Otimizado</h3>
            </div>
            <p className="text-gray-400 text-[9px] sm:text-xs">Posicione-se bem nos mecanismos de busca.</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-5 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-1.5 sm:gap-3 mb-0.5">
              <div className="w-5 h-5 sm:w-9 sm:h-9 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <BarChart3 className="text-purple-400" size={10} />
              </div>
              <h3 className="text-[10px] sm:text-base font-semibold text-white">Analytics</h3>
            </div>
            <p className="text-gray-400 text-[9px] sm:text-xs">Métricas claras em tempo real.</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-5 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-1.5 sm:gap-3 mb-0.5">
              <div className="w-5 h-5 sm:w-9 sm:h-9 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Puzzle className="text-purple-400" size={10} />
              </div>
              <h3 className="text-[10px] sm:text-base font-semibold text-white">Integrações</h3>
            </div>
            <p className="text-gray-400 text-[9px] sm:text-xs">Conecte com suas ferramentas favoritas.</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-5 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-1.5 sm:gap-3 mb-0.5">
              <div className="w-5 h-5 sm:w-9 sm:h-9 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Headphones className="text-purple-400" size={10} />
              </div>
              <h3 className="text-[10px] sm:text-base font-semibold text-white">Suporte 24/7</h3>
            </div>
            <p className="text-gray-400 text-[9px] sm:text-xs">Equipe sempre disponível para ajudar.</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-5 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-1.5 sm:gap-3 mb-0.5">
              <div className="w-5 h-5 sm:w-9 sm:h-9 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                <Palette className="text-purple-400" size={10} />
              </div>
              <h3 className="text-[10px] sm:text-base font-semibold text-white">Customização</h3>
            </div>
            <p className="text-gray-400 text-[9px] sm:text-xs">Personalize cada detalhe do design.</p>
          </div>
        </div>

        <div id="depoimentos" className="mt-10 sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-6 sm:mb-12"
          >
            <h2 className="text-xl sm:text-4xl font-bold text-white">
              Quem usou aprovou
            </h2>
            <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400">
              Veja o que nossos clientes estão falando.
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
              {[
                {
                  name: 'Lucas Silva',
                  role: 'CEO, TechStart',
                  text: 'Nossa taxa de conversão aumentou 40% desde que migramos para essa plataforma. Simplesmente sensacional.',
                  stars: 5,
                },
                {
                  name: 'Ana Oliveira',
                  role: 'Marketing, DigiFlow',
                  text: 'Interface intuitiva e resultados rápidos. Consegui montar minha landing em menos de 2 horas.',
                  stars: 5,
                },
                {
                  name: 'Carlos Santos',
                  role: 'Freelancer',
                  text: 'Finalmente uma ferramenta que entrega o que promete. Design impecável e suporte de primeira.',
                  stars: 5,
                },
                {
                  name: 'Juliana Costa',
                  role: 'Designer, Creativ Lab',
                  text: 'A liberdade de personalização é incrível. Cada projeto sai exatamente como imaginei.',
                  stars: 4,
                },
                {
                  name: 'Rafael Mendes',
                  role: 'Empreendedor',
                  text: 'Minha equipe adotou sem esforço. A curva de aprendizado é quase zero e os resultados aparecem.',
                  stars: 5,
                },
                {
                  name: 'Fernanda Lima',
                  role: 'Analista, GrowUp',
                  text: 'Relatórios claros e suporte ágil. Exatamente o que precisávamos para escalar nossas campanhas.',
                  stars: 4,
                },
                {
                  name: 'Pedro Rocha',
                  role: 'CTO, InovaTech',
                  text: 'Performance excepcional e integração fácil com nossas ferramentas. Recomendo de olhos fechados.',
                  stars: 5,
                },
              ].map((depo, i) => (
                <div
                  key={i}
                  className="w-[130px] sm:w-[170px] aspect-square bg-gray-900/50 border border-gray-800 rounded-lg sm:rounded-xl p-2.5 sm:p-3 hover:border-purple-500/50 transition-colors shrink-0 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-px mb-1.5">
                      {Array.from({ length: depo.stars }).map((_, s) => (
                        <Star
                          key={s}
                          size={10}
                          className="text-yellow-400 fill-yellow-400"
                        />
                      ))}
                      {Array.from({ length: 5 - depo.stars }).map((_, s) => (
                        <Star key={s} size={10} className="text-gray-600" />
                      ))}
                    </div>
                    <p className="text-gray-300 text-[13px] sm:text-[15px] leading-tight">
                      "{depo.text}"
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
      </div>
    </section>

    <section id="precos" className="relative bg-gray-950 py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-gray-950 to-gray-950" />
      <div className="relative z-10 px-8 sm:px-4 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-xl sm:text-4xl font-bold text-white">
            Plano Único
          </h2>
          <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Tudo que você precisa para decolar sua presença online em um único plano, sem surpresas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg sm:text-2xl font-bold text-white mb-6">
              Incluso no plano:
            </h3>
            <ul className="space-y-4">
              {[
                'Landing page responsiva e otimizada',
                'Hospedagem com SSL grátis',
                'Domínio personalizado por 1 ano',
                'Suporte prioritário 24/7',
                'Integração com redes sociais',
                'Relatórios de desempenho mensais',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gray-900/80 border border-purple-500/30 rounded-2xl p-6 sm:p-8 shadow-xl shadow-purple-500/10 hover:border-purple-500/60 transition-all duration-300">
              <div className="flex items-center gap-2 text-yellow-400 mb-4">
                <Clock size={18} />
                <span className="text-sm font-semibold uppercase tracking-wider">Somente hoje</span>
              </div>

              <div className="mb-6">
                <span className="text-5xl sm:text-6xl font-bold text-white">R$ 47</span>
                <span className="text-gray-400 text-lg ml-1">,90</span>
              </div>

              <p className="text-gray-400 text-sm mb-6">
                Pagamento único, sem mensalidades.
              </p>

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

    <section id="faq" className="bg-gray-950 py-16 sm:py-20">
      <div className="px-8 sm:px-4 max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-xl sm:text-4xl font-bold text-white">FAQ</h2>
          <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-400">
            Perguntas frequentes sobre nossa plataforma.
          </p>
        </motion.div>

        <div className="space-y-4">
          {[
            { q: 'Como funciona o processo de criação?', a: 'Basta escolher seu template, personalizar com seu conteúdo e publicar em minutos.' },
            { q: 'Preciso de conhecimentos técnicos?', a: 'Não. Nossa plataforma foi projetada para qualquer pessoa usar, sem precisar de programação.' },
            { q: 'Há suporte após a compra?', a: 'Sim! Oferecemos suporte 24/7 para ajudar com qualquer dúvida ou problema.' },
            { q: 'Posso cancelar quando quiser?', a: 'Como é pagamento único, você tem acesso vitalício sem mensalidades ou taxas recorrentes.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 hover:border-purple-500/30 transition-colors"
            >
              <h3 className="text-white font-semibold text-sm sm:text-base mb-2">{item.q}</h3>
              <p className="text-gray-400 text-xs sm:text-sm">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <footer className="bg-gray-950 border-t border-gray-800 py-4">
      <div className="px-8 sm:px-4 max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-center gap-3 text-xs text-gray-500">
          <span>&copy; 2026 Logo. Todos os direitos reservados.</span>
          <span className="text-gray-700">|</span>
          <span>contato@exemplo.com</span>
          <span className="text-gray-700">|</span>
          <span>(11) 99999-9999</span>
        </div>
      </div>
    </footer>
    </>
  )
}

export default App
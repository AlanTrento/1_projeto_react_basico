// Objetos de configuracao para animacoes do Framer Motion
// Usamos spread {...fadeInUp} nos componentes para aplicar as props de uma vez
// Isso evita repetir initial/whileInView/viewport/transition em todo lugar

// fadeInUp: elemento sobe 20px enquanto aparece
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },         // anima apenas 1 vez
  transition: { duration: 0.6 },
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay: 0.2 },
}

// staggerItem recebe um delay personalizado (ex: item 0 = 0s, item 1 = 0.1s...)
export const staggerItem = (delay) => ({
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, delay },
})

import { hardSkills, softSkills } from '../data/conteudo.js'
import CartaoSkill from './CartaoSkill.jsx'
import TituloSecao from './TituloSecao.jsx'

const coresSoft = ['bg-broto', 'bg-ceu', 'bg-creme']

// inclinação alternada (-2.5°, 0°, 2.5°…) para parecer coisa colada na página
function giro(i) {
  return `${((i % 3) - 1) * 2.5}deg`
}

// Seção "Minhas Skills" (sem estado).
// Hard skills em "onda" (cartões pares mais baixos), chegando da esquerda;
// soft skills como bilhetes coloridos com fita, chegando da direita.
function Skills() {
  return (
    <section id="skills" aria-labelledby="titulo-skills" className="granulado relative overflow-clip bg-linear-to-br from-[#D3E9B4] via-[#DDEBD8] to-[#C8DDE6] px-6 py-24 md:pb-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <TituloSecao forte="Minhas" cursiva="Skills" className="text-6xl md:text-8xl" cursivaClassName="left-[38%]! text-6xl md:text-8xl" />

        <div className="mt-16 grid gap-14 lg:mt-36 lg:grid-cols-[1fr_260px] lg:items-center">
          <div>
            <h3 id="titulo-skills" className="font-sans text-xl font-medium text-musgo">Hard Skills:</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
              {hardSkills.map((skill, i) => (
                <CartaoSkill key={skill.nome} giro={giro(i)} {...skill} />
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xl font-medium text-musgo lg:text-right">Soft Skills:</h3>
            <ul className="mt-6 flex flex-wrap gap-6 lg:flex-col lg:items-end">
              {softSkills.map((skill, i) => (
                <li key={skill} style={{ rotate: giro(i + 2) }} className={`relative rounded-xl px-8 py-5 font-display text-2xl text-cafe shadow-md entra-direita ${coresSoft[i]}`}>
                  <span aria-hidden="true" className="absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-3 bg-white/60" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

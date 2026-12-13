import { hardSkills, softSkills } from '../data/conteudo'
import IconeSkill from './IconeSkill'
import TituloSecao from './TituloSecao'
import useEntrada from '../hooks/useEntrada'

const coresSoft = ['bg-broto', 'bg-ceu', 'bg-creme']
// inclinação alternada (-2.5°, 0°, 2.5°…) para parecer coisa colada na página
const giro = (i) => `${((i % 3) - 1) * 2.5}deg`

/**
 * Cartão de uma hard skill.
 * Em repouso mostra só o logo, levemente inclinado. Com o mouse em cima (ou foco pelo
 * teclado / toque no celular) ele se endireita e aparecem a porcentagem e a barra.
 * A variante `ativo:` é criada no tailwind.config.js e vale para hover e foco.
 *
 * @param {object} props
 * @param {string} props.nome Nome lido pelo leitor de tela.
 * @param {number} props.nivel Porcentagem (0 a 100): largura da barra.
 * @param {string} props.icone Chave do ícone em <IconeSkill>.
 * @param {number} props.ordem Posição na lista: define a inclinação e o atraso da entrada.
 * @param {string} props.entrada Classe da animação de entrada, vinda da lista (useEntrada).
 */
function CartaoSkill({ nome, nivel, icone, ordem, entrada }) {
  return (
    <li className={`group md:even:mt-10 ${entrada}`} style={{ animationDelay: `${ordem * 80}ms` }}>
      <button
        type="button"
        aria-label={`${nome}: ${nivel}%`}
        style={{ '--giro': giro(ordem) }}
        className="flex h-32 w-full rotate-[var(--giro)] items-center justify-center rounded-2xl bg-white p-4 shadow-md transition duration-300 ativo:-translate-y-1 ativo:rotate-0 ativo:shadow-xl"
      >
        <IconeSkill nome={icone} className="h-16 w-14 shrink-0" />
        <span aria-hidden="true" className="max-w-0 overflow-hidden text-left opacity-0 transition-all duration-300 ativo:ml-4 ativo:max-w-[200px] ativo:flex-1 ativo:opacity-100">
          <span className="block font-sans text-xl font-medium text-musgo">{nivel}%</span>
          <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-[#C9C9C0]">
            <span className="block h-full w-0 rounded-full bg-musgo transition-[width] duration-700 ease-out ativo:w-[var(--nivel)]" style={{ '--nivel': `${nivel}%` }} />
          </span>
        </span>
      </button>
    </li>
  )
}

/**
 * Seção "Minhas Skills".
 * Hard skills em "onda" (cartões pares mais baixos) chegando da esquerda, um de cada vez;
 * soft skills como bilhetes coloridos com fita, chegando da direita.
 * Uma única `useEntrada` por lista; cada item só recebe um atraso diferente.
 */
export default function Skills() {
  const [hardRef, entradaHard] = useEntrada('esquerda')
  const [softRef, entradaSoft] = useEntrada('direita')

  return (
    <section id="skills" aria-labelledby="titulo-skills" className="granulado relative overflow-hidden bg-gradient-to-br from-[#D3E9B4] via-[#DDEBD8] to-[#C8DDE6] px-6 py-24 md:pb-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <TituloSecao forte="Minhas" cursiva="Skills" className="text-6xl md:text-8xl" cursivaClassName="!left-[38%] text-6xl md:text-8xl" />

        <div className="mt-16 grid gap-14 lg:mt-36 lg:grid-cols-[1fr_260px] lg:items-center">
          <div>
            <h3 id="titulo-skills" className="font-sans text-xl font-medium text-musgo">Hard Skills:</h3>
            <ul ref={hardRef} className="mt-4 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
              {hardSkills.map((s, i) => <CartaoSkill key={s.nome} ordem={i} entrada={entradaHard} {...s} />)}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xl font-medium text-musgo lg:text-right">Soft Skills:</h3>
            <ul ref={softRef} className="mt-6 flex flex-wrap gap-6 lg:flex-col lg:items-end">
              {softSkills.map((s, i) => (
                <li
                  key={s}
                  style={{ rotate: giro(i + 2), animationDelay: `${i * 120}ms` }}
                  className={`relative rounded-xl px-8 py-5 font-display text-2xl text-cafe shadow-md ${coresSoft[i]} ${entradaSoft}`}
                >
                  <span aria-hidden="true" className="absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-3 bg-white/60" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

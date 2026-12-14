import IconeSkill from './IconeSkill.jsx'

// Cartão de uma hard skill (componente sem estado: só desenha as props).
// Em repouso mostra só o logo, inclinado (giro). Com o mouse em cima, ou com o
// foco pelo teclado/toque, ele se endireita e aparecem a porcentagem e a barra.
// A variante ativo: está no index.css e vale para hover e foco.
function CartaoSkill({ nome, nivel, icone, giro }) {
  return (
    <li className="group entra-esquerda md:even:mt-10">
      <button
        type="button"
        aria-label={`${nome}: ${nivel}%`}
        style={{ '--giro': giro }}
        className="flex h-32 w-full rotate-(--giro) items-center justify-center rounded-2xl bg-white p-4 shadow-md transition duration-300 ativo:-translate-y-1 ativo:rotate-0 ativo:shadow-xl"
      >
        <IconeSkill nome={icone} className="h-16 w-14 shrink-0" />
        <span aria-hidden="true" className="max-w-0 overflow-hidden text-left opacity-0 transition-all duration-300 ativo:ml-4 ativo:max-w-[200px] ativo:flex-1 ativo:opacity-100">
          <span className="block font-sans text-xl font-medium text-musgo">{nivel}%</span>
          <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-[#C9C9C0]">
            <span className="block h-full w-0 rounded-full bg-musgo transition-[width] duration-700 ease-out ativo:w-(--nivel)" style={{ '--nivel': `${nivel}%` }} />
          </span>
        </span>
      </button>
    </li>
  )
}

export default CartaoSkill

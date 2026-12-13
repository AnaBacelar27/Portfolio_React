import { menu } from '../data/conteudo'

/** Menu em pílula do topo. Cada item é uma âncora que rola suavemente até a seção de mesmo id. */
export default function Menu() {
  return (
    <nav aria-label="Seções" className="absolute inset-x-0 top-4 z-30 flex justify-center px-4 md:top-8">
      <ul className="flex gap-4 rounded-2xl bg-[#7A6A55]/70 px-6 py-3 text-sm backdrop-blur-sm sm:gap-10 sm:px-12 md:text-lg">
        {menu.map((id) => (
          <li key={id}>
            <a href={`#${id}`} className="text-broto transition hover:text-white">{id}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

import useEntrada from '../hooks/useEntrada'

/**
 * Título de seção no padrão do Figma: palavra pesada em caixa alta + palavra cursiva por cima.
 * Entra deslizando quando aparece na tela (ver `useEntrada`).
 *
 * @param {object} props
 * @param {string} [props.id] id do <h2> (usado pelo aria-labelledby da seção).
 * @param {string} props.forte Palavra em caixa alta.
 * @param {string} props.cursiva Palavra cursiva sobreposta (lida pelo leitor de tela via sr-only).
 * @param {string} [props.className] Classes extras do <h2> (tamanho, margem).
 * @param {string} [props.cursivaClassName] Classes extras da palavra cursiva (posição, tamanho).
 * @param {'esquerda' | 'direita' | 'baixo'} [props.lado='esquerda'] De onde o título chega.
 */
export default function TituloSecao({ id, forte, cursiva, className, cursivaClassName, lado = 'esquerda' }) {
  const [ref, entrada] = useEntrada(lado, 0.5)

  return (
    <h2 ref={ref} id={id} className={`relative inline-block font-display uppercase leading-none tracking-tight text-cafe ${entrada} ${className}`}>
      {forte}
      <span aria-hidden="true" className={`pointer-events-none absolute left-1/3 top-1/2 font-script normal-case tracking-normal text-musgo ${cursivaClassName}`}>
        {cursiva}
      </span>
      <span className="sr-only"> {cursiva}</span>
    </h2>
  )
}

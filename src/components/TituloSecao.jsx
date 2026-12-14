// De onde o título chega. As classes ficam escritas por inteiro
// para o Tailwind encontrá-las (entra-... estão no index.css).
const entradas = {
  esquerda: 'entra-esquerda',
  direita: 'entra-direita',
  baixo: 'entra-baixo',
}

// Título de seção no padrão do Figma: palavra pesada em caixa alta + palavra
// cursiva por cima. A cursiva é lida pelo leitor de tela pelo sr-only.
function TituloSecao({ id, forte, cursiva, className, cursivaClassName, lado = 'esquerda' }) {
  return (
    <h2 id={id} className={`relative inline-block font-display leading-none tracking-tight text-cafe uppercase ${entradas[lado]} ${className}`}>
      {forte}
      <span aria-hidden="true" className={`pointer-events-none absolute top-1/2 left-1/3 font-script tracking-normal text-musgo normal-case ${cursivaClassName}`}>
        {cursiva}
      </span>
      <span className="sr-only"> {cursiva}</span>
    </h2>
  )
}

export default TituloSecao

// Estrela decorativa (SVG). Pinta com a cor do texto (text-...).
// O spread {...props} repassa className, style etc. para o <svg>.
function Estrela(props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M50 2l13 33 35 3-27 22 9 36-30-20-30 20 9-36L2 38l35-3z" />
    </svg>
  )
}

export default Estrela

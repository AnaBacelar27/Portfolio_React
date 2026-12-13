// Forma de uma das "cobras" do logo do Python (a outra é a mesma girada 180°).
const cobra = 'M24 4c-10 0-9.4 4.3-9.4 4.3V13h9.6v1.4H10.8S4 13.6 4 24s5.9 10 5.9 10h3.5v-4.8s-.2-5.9 5.8-5.9h9.7s5.6.1 5.6-5.4V9.4S35.3 4 24 4zm-5.4 3.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z'

/**
 * Logos simplificados das ferramentas, em SVG próprio (sem arquivos de imagem).
 * @param {object} props
 * @param {'figma'|'photoshop'|'html'|'css'|'js'|'react'|'python'} props.nome Qual logo desenhar.
 * @param {string} [props.className]
 * @returns {JSX.Element | null} null se o nome não for conhecido.
 */
export default function IconeSkill({ nome, className }) {
  switch (nome) {
    case 'figma':
      return (
        <svg viewBox="0 0 38 57" className={className} aria-hidden="true">
          <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
          <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
          <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
          <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
          <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
        </svg>
      )
    case 'photoshop':
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <rect width="60" height="60" rx="11" fill="#001E36" />
          <rect x="2.5" y="2.5" width="55" height="55" rx="9" fill="none" stroke="#31A8FF" strokeWidth="2" />
          <text x="30" y="40" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="24" fill="#31A8FF">Ps</text>
        </svg>
      )
    case 'html':
    case 'css': {
      const cor = nome === 'html' ? '#E44D26' : '#1572B6'
      const claro = nome === 'html' ? '#F16529' : '#33A9DC'
      return (
        <svg viewBox="0 0 50 66" className={className} aria-hidden="true">
          <text x="25" y="9" textAnchor="middle" fontFamily="Archivo Black, sans-serif" fontSize="9" fill="#111">{nome.toUpperCase()}</text>
          <path fill={cor} d="M4 13h42l-4 44-17 6-17-6z" />
          <path fill={claro} d="M25 17v42l14-4 3.4-38z" />
          <text x="25" y="49" textAnchor="middle" fontFamily="Archivo Black, sans-serif" fontSize="28" fill="#fff">{nome === 'html' ? '5' : '3'}</text>
        </svg>
      )
    }
    case 'js':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect width="48" height="48" rx="4" fill="#F7DF1E" />
          <text x="44" y="42" textAnchor="end" fontFamily="Archivo Black, sans-serif" fontSize="20" fill="#111">JS</text>
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true">
          <g fill="none" stroke="#149ECA" strokeWidth="1">
            {[0, 60, 120].map((a) => <ellipse key={a} rx="11" ry="4.2" transform={`rotate(${a})`} />)}
          </g>
          <circle r="2" fill="#149ECA" />
        </svg>
      )
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path fill="#3776AB" fillRule="evenodd" d={cobra} />
          <path fill="#FFD43B" fillRule="evenodd" d={cobra} transform="rotate(180 24 24)" />
        </svg>
      )
    default:
      return null
  }
}

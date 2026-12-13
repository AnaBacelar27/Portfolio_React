// Desenho do cursor: X = contorno preto, W = branco, . = vazio.
const linhas = [
  'X..........',
  'XX.........',
  'XWX........',
  'XWWX.......',
  'XWWWX......',
  'XWWWWX.....',
  'XWWWWWX....',
  'XWWWWWWX...',
  'XWWWWWWWX..',
  'XWWWWWXXXX.',
  'XWWXWWX....',
  'XWX.XWWX...',
  'XX..XWWX...',
  'X....XWWX..',
  '.....XWWX..',
  '......XX...',
]

/**
 * Cursor em pixel art (decoração da seção "Quem eu sou").
 * Cada letra de `linhas` vira um quadradinho de 1×1 no SVG.
 * @param {{ className?: string }} props
 */
export default function CursorPixel({ className }) {
  return (
    <svg viewBox="0 0 11 16" aria-hidden="true" className={className} shapeRendering="crispEdges">
      {linhas.flatMap((linha, y) =>
        [...linha].map((c, x) =>
          c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c === 'X' ? '#111' : '#fff'} />,
        ),
      )}
    </svg>
  )
}

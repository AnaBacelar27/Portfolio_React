/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        creme: '#F4F0DE',
        cafe: '#3A1F0F',
        broto: '#B9DA8F',
        folha: '#A9C982',
        musgo: '#82A05E',
        ceu: '#9DC1D8',
        oxy: '#85B2CF',
        seeds: '#075056',
        zelo: '#155273',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        script: ['"Pinyon Script"', 'cursive'],
        serif: ['"Playfair Display"', 'serif'],
        rounded: ['Sniglet', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        pixel: ['"VT323"', 'monospace'],
      },
      keyframes: {
        flutua: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        surge: { from: { opacity: 0, transform: 'scale(.96)' } },
        some: { '0%,70%': { opacity: 1 }, '100%': { opacity: 0, visibility: 'hidden' } },
        // foto do topo: sobe de trás da mancha, passa um pouco do ponto e assenta
        emerge: { '0%': { opacity: 0, transform: 'translateY(40%) scale(.85)' }, '60%': { opacity: 1, transform: 'translateY(-3%) scale(1.03)' }, '100%': { transform: 'none' } },
        // mancha marrom: cresce girando e "derrete" de círculo para o formato final
        mancha: { from: { transform: 'scale(0) rotate(-30deg)', borderRadius: '50%' } },
        // estrelas: entram crescendo e girando; depois giram devagar sem parar
        estrela: { from: { scale: '0', rotate: '-220deg' }, to: { scale: '1', rotate: '0deg' } },
        gira: { to: { rotate: '360deg' } },
        // títulos, fotos e componentes chegam deslizando do lado em que ficam.
        // Usa a propriedade `translate` (e não `transform`) e preenchimento "backwards":
        // assim não apaga giros (rotate) nem o hover das peças depois que termina.
        daEsquerda: { from: { opacity: 0, translate: '-40vw 0' } },
        daDireita: { from: { opacity: 0, translate: '40vw 0' } },
        deBaixo: { from: { opacity: 0, translate: '0 40vh' } },
        logo: { '0%': { opacity: 0, transform: 'scale(.6)' }, '40%,100%': { opacity: 1, transform: 'scale(1)' } },
      },
      animation: {
        flutua: 'flutua 4s ease-in-out infinite',
        surge: 'surge .45s ease-out both',
        some: 'some 1.6s ease-in forwards',
        emerge: 'emerge 1.1s cubic-bezier(.2,.8,.2,1) .35s both',
        mancha: 'mancha .9s cubic-bezier(.3,1.3,.5,1) both',
        estrela: 'estrela .9s cubic-bezier(.3,1.5,.5,1) both, gira 30s linear infinite',
        'da-esquerda': 'daEsquerda .9s cubic-bezier(.2,.8,.2,1) backwards',
        'da-direita': 'daDireita .9s cubic-bezier(.2,.8,.2,1) backwards',
        'de-baixo': 'deBaixo 1s cubic-bezier(.2,.8,.2,1) backwards',
        logo: 'logo 1.1s cubic-bezier(.2,.8,.2,1) both',
      },
    },
  },
  // ativo: vale quando o mouse está sobre o .group ou quando algo dentro dele tem foco
  plugins: [({ addVariant }) => addVariant('ativo', '.group:is(:hover,:focus-within) &')],
}

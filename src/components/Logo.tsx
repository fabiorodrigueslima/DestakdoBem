type Props = { claro?: boolean }

// Logo horizontal: coração + nome. "claro" = versão para fundo escuro (rodapé)
export function Logo({ claro = false }: Props) {
  return (
    <span className={`logo ${claro ? 'logo--claro' : ''}`}>
      <svg className="logo__coracao" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logo-coracao" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff3b3b" />
            <stop offset="1" stopColor="#b3090f" />
          </linearGradient>
        </defs>
        <path
          d="M32 56 C32 56 6 40 6 21 C6 11 13 5 21 5 C27 5 32 9 32 14 C32 9 37 5 43 5 C51 5 58 11 58 21 C58 40 32 56 32 56Z"
          fill="url(#logo-coracao)"
        />
        <ellipse cx="20" cy="17" rx="6" ry="3.5" fill="#fff" opacity=".5" transform="rotate(-30 20 17)" />
      </svg>
      <span className="logo__texto">
        <span className="logo__instituto">Instituto</span>
        <span className="logo__nome">
          Destak <em>do Bem</em>
        </span>
      </span>
    </span>
  )
}

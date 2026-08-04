import { Link } from 'react-router-dom'

export function NotFoundPage(): JSX.Element {
  return (
    <main id="conteudo" className="shell flex min-h-[70svh] flex-col items-center justify-center py-28 text-center">
      <p className="eyebrow">Página não encontrada</p>
      <h1 className="display mt-4 text-[2.4rem] leading-tight sm:text-[3.4rem]">
        Este endereço não existe, mas o <span className="serif-accent">nosso</span> sim.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
        Rua Zico de Castro, 309 — Jardim Paulistano, Avaré. Cultos às quartas, 20h, e aos domingos,
        19h.
      </p>
      <Link
        to="/"
        className="mt-9 inline-flex min-h-[48px] items-center rounded-full bg-text px-6 text-sm font-medium text-bg"
      >
        Voltar para o início
      </Link>
    </main>
  )
}

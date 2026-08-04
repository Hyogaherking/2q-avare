import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { church } from '@/data/church'
import { privacySections, privacyUpdatedAt } from '@/data/privacy'

export function PrivacyPage(): JSX.Element {
  return (
    <main id="conteudo" className="shell py-28 sm:py-36">
      <Link
        to="/"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-text"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Voltar para o início
      </Link>

      <h1 className="display mt-8 text-[2.2rem] leading-tight sm:text-[3rem]">
        Política de Privacidade
      </h1>
      <p className="mt-3 text-sm text-muted">Atualizada em {privacyUpdatedAt}.</p>
      <div aria-hidden="true" className="mt-8 h-px w-full max-w-md bg-quad-gradient opacity-70" />

      <div className="mt-12 flex max-w-2xl flex-col gap-10">
        {privacySections.map((section) => (
          <section key={section.id} aria-labelledby={`privacy-page-${section.id}`}>
            <h2 id={`privacy-page-${section.id}`} className="text-lg font-semibold text-text">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 flex flex-col gap-2.5">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-quad-blue" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <p className="mt-16 text-sm text-muted">
        {church.name} — {church.address.street}, {church.address.district}, {church.address.city} —{' '}
        {church.address.state}.
      </p>
    </main>
  )
}

import { Modal } from '@/components/ui/Modal'
import { privacySections, privacyUpdatedAt } from '@/data/privacy'
import { useSiteUI } from '@/lib/site-ui'

export function PrivacyModal(): JSX.Element {
  const { privacyModalOpen, closePrivacyModal } = useSiteUI()

  return (
    <Modal
      open={privacyModalOpen}
      onClose={closePrivacyModal}
      title="Política de Privacidade"
      description={`Atualizada em ${privacyUpdatedAt}.`}
      size="lg"
    >
      <div className="flex flex-col gap-7">
        {privacySections.map((section) => (
          <section key={section.id} aria-labelledby={`privacy-${section.id}`}>
            <h3 id={`privacy-${section.id}`} className="text-base font-semibold text-text">
              {section.title}
            </h3>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-2 text-sm leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-3 flex flex-col gap-2">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-quad-blue" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </Modal>
  )
}

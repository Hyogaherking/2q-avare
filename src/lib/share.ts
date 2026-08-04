export interface ShareInput {
  title: string
  text: string
  url?: string
}

export type ShareResult = 'shared' | 'copied' | 'failed'

/** Web Share API com fallback para cópia na área de transferência. */
export async function shareOrCopy(input: ShareInput): Promise<ShareResult> {
  const payload = { title: input.title, text: input.text, url: input.url }

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(payload)
      return 'shared'
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'failed'
    }
  }

  const fullText = input.url ? `${input.text}\n\n${input.url}` : input.text

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(fullText)
      return 'copied'
    }
  } catch {
    // Segue para o fallback abaixo.
  }

  try {
    const area = document.createElement('textarea')
    area.value = fullText
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    document.body.removeChild(area)
    return 'copied'
  } catch {
    return 'failed'
  }
}

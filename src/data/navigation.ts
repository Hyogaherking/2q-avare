export interface NavLink {
  id: string
  label: string
  /** ID da seção correspondente na página. */
  target: string
}

export const navLinks: readonly NavLink[] = [
  { id: 'inicio', label: 'Início', target: 'inicio' },
  { id: 'jesus', label: 'Conheça Jesus', target: 'conheca-jesus' },
  { id: 'igreja', label: 'Nossa Igreja', target: 'nossa-igreja' },
  { id: 'cultos', label: 'Cultos', target: 'cultos' },
  { id: 'eventos', label: 'Eventos', target: 'eventos' },
  { id: 'contato', label: 'Contato', target: 'localizacao' },
]

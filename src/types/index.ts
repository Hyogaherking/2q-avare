/** Dias da semana no padrão JavaScript: 0 = domingo … 6 = sábado. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export interface Service {
  /** Identificador estável, usado em âncoras e analytics. */
  id: string
  /** Nome exibido, ex.: "Celebração de Domingo". */
  name: string
  weekday: Weekday
  /** Hora de início no fuso da igreja (0–23). */
  hour: number
  /** Minuto de início (0–59). */
  minute: number
  /** Duração estimada, usada para o evento de calendário. */
  durationMinutes: number
  description: string
  /** Rótulo curto de horário, ex.: "20h". */
  timeLabel: string
}

export type NextServiceStatus = 'live' | 'today' | 'tomorrow' | 'upcoming'

export interface NextServiceInfo {
  service: Service
  /** Instante exato do início do próximo culto. */
  startsAt: Date
  endsAt: Date
  status: NextServiceStatus
  daysUntil: number
  /** Frase pronta, ex.: "Nosso próximo encontro é hoje, às 20h." */
  message: string
  /** Rótulo curto, ex.: "Hoje, 20h". */
  shortLabel: string
}

export interface ChurchEvent {
  id: string
  title: string
  /** Data e hora de início no formato ISO com fuso, ex.: 2026-09-12T19:00:00-03:00 */
  startsAt: string
  endsAt?: string
  location: string
  description: string
  audience: string
  image?: string
  imageAlt?: string
  detailsUrl?: string
}

export interface Ministry {
  id: string
  name: string
  description: string
  audience: string
  schedule: string
  image?: string
  imageAlt?: string
  contactUrl?: string
}

export interface Testimonial {
  id: string
  /** Nome ou primeiro nome, conforme autorização. */
  name: string
  text: string
  category?: string
  photo?: string
  photoAlt?: string
  /** Só é exibido quando true. Nunca publique sem autorização. */
  authorized: boolean
}

export type QuadColor = 'red' | 'yellow' | 'blue' | 'purple'

export interface Belief {
  id: string
  title: string
  description: string
  color: QuadColor
  icon: 'cross' | 'flame' | 'heart-pulse' | 'sunrise'
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  icon: 'music' | 'shirt' | 'users' | 'hand-heart' | 'wallet' | 'door-open'
}

export interface GalleryItem {
  id: string
  category: string
  caption: string
  /** Caminho do arquivo real. Enquanto não existir, o placeholder é exibido. */
  src?: string
  alt: string
  /** Define o tamanho do card no bento grid. */
  span: 'sm' | 'md' | 'lg' | 'tall' | 'wide'
}

export interface MissionPillar {
  id: string
  title: string
  description: string
  color: QuadColor
}

export interface VisitRequestPayload {
  name: string
  whatsapp?: string
  visitDate?: string
  peopleCount: number
  bringingChildren: boolean
  notes?: string
  consent: true
}

export interface PrayerRequestPayload {
  name?: string
  whatsapp?: string
  request: string
  confidential: boolean
  consent: true
}

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export interface SubmitResult {
  ok: boolean
  message: string
}

/** Status de acompanhamento no painel administrativo. */
export type SubmissionStatus = 'novo' | 'em_andamento' | 'concluido'

export interface PrayerRequestRecord {
  id: string
  createdAt: string
  updatedAt: string
  name: string | null
  whatsapp: string | null
  request: string
  confidential: boolean
  status: SubmissionStatus
  assignedTo: string | null
  internalNotes: string | null
}

export interface VisitRequestRecord {
  id: string
  createdAt: string
  updatedAt: string
  name: string
  whatsapp: string | null
  visitDate: string | null
  peopleCount: number
  bringingChildren: boolean
  notes: string | null
  status: SubmissionStatus
  assignedTo: string | null
  internalNotes: string | null
}

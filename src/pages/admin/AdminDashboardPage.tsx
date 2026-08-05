import { useEffect, useId, useMemo, useState } from 'react'
import { LogOut, RefreshCcw } from 'lucide-react'
import { useAdminAuth } from '@/lib/adminAuth'
import { useNoIndex } from '@/hooks/useNoIndex'
import {
  fetchPrayerRequests,
  fetchVisitRequests,
  updatePrayerRequest,
  updateVisitRequest,
} from '@/lib/adminData'
import { GradientButton } from '@/components/ui/GradientButton'
import { cn } from '@/lib/utils'
import type { PrayerRequestRecord, SubmissionStatus, VisitRequestRecord } from '@/types'

type Tab = 'oracao' | 'visita'
type StatusFilter = 'todos' | SubmissionStatus

const STATUS_LABEL: Record<SubmissionStatus, string> = {
  novo: 'Novo',
  em_andamento: 'Em andamento',
  concluido: 'Concluído',
}

const STATUS_DOT: Record<SubmissionStatus, string> = {
  novo: 'bg-quad-yellow',
  em_andamento: 'bg-quad-blue',
  concluido: 'bg-emerald-400',
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

interface EditorProps {
  id: string
  status: SubmissionStatus
  assignedTo: string | null
  internalNotes: string | null
  onSave: (update: { status: SubmissionStatus; assignedTo: string | null; internalNotes: string | null }) => Promise<boolean>
}

function SubmissionEditor({ id, status, assignedTo, internalNotes, onSave }: EditorProps): JSX.Element {
  const uid = useId()
  const [nextStatus, setNextStatus] = useState<SubmissionStatus>(status)
  const [nextAssignedTo, setNextAssignedTo] = useState(assignedTo ?? '')
  const [nextNotes, setNextNotes] = useState(internalNotes ?? '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const dirty =
    nextStatus !== status || nextAssignedTo !== (assignedTo ?? '') || nextNotes !== (internalNotes ?? '')

  const handleSave = async (): Promise<void> => {
    setSaving(true)
    setSaved(false)
    const ok = await onSave({
      status: nextStatus,
      assignedTo: nextAssignedTo.trim() || null,
      internalNotes: nextNotes.trim() || null,
    })
    setSaving(false)
    setSaved(ok)
  }

  return (
    <div className="mt-4 grid gap-3 border-t border-stroke pt-4 sm:grid-cols-3">
      <label className="flex flex-col gap-1.5 text-xs text-muted">
        Status
        <select
          id={`${id}-${uid}-status`}
          value={nextStatus}
          onChange={(event) => setNextStatus(event.target.value as SubmissionStatus)}
          className="min-h-[40px] rounded-lg border border-stroke bg-surface-light/60 px-3 text-sm text-text"
        >
          {(Object.keys(STATUS_LABEL) as SubmissionStatus[]).map((value) => (
            <option key={value} value={value}>
              {STATUS_LABEL[value]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-xs text-muted">
        Responsável
        <input
          id={`${id}-${uid}-assigned`}
          type="text"
          value={nextAssignedTo}
          onChange={(event) => setNextAssignedTo(event.target.value)}
          placeholder="Nome de quem está acompanhando"
          className="min-h-[40px] rounded-lg border border-stroke bg-surface-light/60 px-3 text-sm text-text placeholder:text-muted/70"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-xs text-muted sm:col-span-1">
        Observações internas
        <textarea
          id={`${id}-${uid}-notes`}
          value={nextNotes}
          onChange={(event) => setNextNotes(event.target.value)}
          rows={1}
          placeholder="Só a equipe vê isso"
          className="min-h-[40px] resize-y rounded-lg border border-stroke bg-surface-light/60 px-3 py-2 text-sm text-text placeholder:text-muted/70"
        />
      </label>

      <div className="flex items-center gap-3 sm:col-span-3">
        <GradientButton
          type="button"
          size="sm"
          variant="secondary"
          disabled={!dirty || saving}
          onClick={() => void handleSave()}
        >
          {saving ? 'Salvando…' : 'Salvar'}
        </GradientButton>
        {saved && !dirty && <span className="text-xs text-emerald-400">Salvo.</span>}
      </div>
    </div>
  )
}

function StatusFilterBar({
  value,
  onChange,
}: {
  value: StatusFilter
  onChange: (next: StatusFilter) => void
}): JSX.Element {
  const options: { value: StatusFilter; label: string }[] = [
    { value: 'todos', label: 'Todos' },
    { value: 'novo', label: 'Novo' },
    { value: 'em_andamento', label: 'Em andamento' },
    { value: 'concluido', label: 'Concluído' },
  ]
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            'min-h-[36px] rounded-full border px-3.5 text-xs transition-colors',
            value === option.value
              ? 'border-white/25 bg-white/[0.09] text-text'
              : 'border-stroke bg-surface-light/40 text-muted hover:text-text',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function PrayerList({ items, onRefresh }: { items: PrayerRequestRecord[]; onRefresh: () => void }): JSX.Element {
  if (items.length === 0) {
    return <p className="py-10 text-center text-sm text-muted">Nenhum pedido nesse filtro.</p>
  }

  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.id} className="rounded-2xl border border-stroke bg-surface/50 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT[item.status])} />
                <span className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                  {STATUS_LABEL[item.status]}
                </span>
              </div>
              <p className="mt-1.5 text-base font-medium text-text">{item.name ?? 'Não identificado'}</p>
              {item.whatsapp && <p className="text-sm text-muted">{item.whatsapp}</p>}
            </div>
            <div className="text-right text-xs text-muted">
              <p>{formatDate(item.createdAt)}</p>
              {item.confidential && <p className="mt-1 text-quad-yellow">Confidencial</p>}
            </div>
          </div>

          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-text/90">{item.request}</p>

          <SubmissionEditor
            id={item.id}
            status={item.status}
            assignedTo={item.assignedTo}
            internalNotes={item.internalNotes}
            onSave={async (update) => {
              const ok = await updatePrayerRequest(item.id, update)
              if (ok) onRefresh()
              return ok
            }}
          />
        </li>
      ))}
    </ul>
  )
}

function VisitList({ items, onRefresh }: { items: VisitRequestRecord[]; onRefresh: () => void }): JSX.Element {
  if (items.length === 0) {
    return <p className="py-10 text-center text-sm text-muted">Nenhuma solicitação nesse filtro.</p>
  }

  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.id} className="rounded-2xl border border-stroke bg-surface/50 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT[item.status])} />
                <span className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                  {STATUS_LABEL[item.status]}
                </span>
              </div>
              <p className="mt-1.5 text-base font-medium text-text">{item.name}</p>
              {item.whatsapp && <p className="text-sm text-muted">{item.whatsapp}</p>}
            </div>
            <div className="text-right text-xs text-muted">
              <p>{formatDate(item.createdAt)}</p>
              {item.visitDate && <p className="mt-1">Visita: {item.visitDate}</p>}
            </div>
          </div>

          <p className="mt-3 text-sm text-text/90">
            {item.peopleCount} {item.peopleCount === 1 ? 'pessoa' : 'pessoas'}
            {item.bringingChildren ? ' · levará crianças' : ''}
          </p>
          {item.notes && (
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-text/90">{item.notes}</p>
          )}

          <SubmissionEditor
            id={item.id}
            status={item.status}
            assignedTo={item.assignedTo}
            internalNotes={item.internalNotes}
            onSave={async (update) => {
              const ok = await updateVisitRequest(item.id, update)
              if (ok) onRefresh()
              return ok
            }}
          />
        </li>
      ))}
    </ul>
  )
}

export function AdminDashboardPage(): JSX.Element {
  useNoIndex()
  const { session, signOut } = useAdminAuth()
  const [tab, setTab] = useState<Tab>('oracao')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos')
  const [prayers, setPrayers] = useState<PrayerRequestRecord[]>([])
  const [visits, setVisits] = useState<VisitRequestRecord[]>([])
  const [loading, setLoading] = useState(true)

  const loadAll = async (): Promise<void> => {
    setLoading(true)
    const [prayerData, visitData] = await Promise.all([fetchPrayerRequests(), fetchVisitRequests()])
    setPrayers(prayerData)
    setVisits(visitData)
    setLoading(false)
  }

  useEffect(() => {
    void loadAll()
  }, [])

  const filteredPrayers = useMemo(
    () => (statusFilter === 'todos' ? prayers : prayers.filter((item) => item.status === statusFilter)),
    [prayers, statusFilter],
  )
  const filteredVisits = useMemo(
    () => (statusFilter === 'todos' ? visits : visits.filter((item) => item.status === statusFilter)),
    [visits, statusFilter],
  )

  const newCount =
    prayers.filter((item) => item.status === 'novo').length +
    visits.filter((item) => item.status === 'novo').length

  return (
    <main id="conteudo" className="shell py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Painel administrativo</p>
          <h1 className="display mt-2 text-2xl sm:text-3xl">
            Pedidos e visitas{newCount > 0 && <span className="text-quad-yellow"> · {newCount} novos</span>}
          </h1>
          <p className="mt-1 text-sm text-muted">{session?.user.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <GradientButton
            type="button"
            size="sm"
            variant="secondary"
            icon={<RefreshCcw aria-hidden="true" className="h-3.5 w-3.5" />}
            iconPosition="left"
            onClick={() => void loadAll()}
          >
            Atualizar
          </GradientButton>
          <GradientButton
            type="button"
            size="sm"
            variant="ghost"
            icon={<LogOut aria-hidden="true" className="h-3.5 w-3.5" />}
            iconPosition="left"
            onClick={() => void signOut()}
          >
            Sair
          </GradientButton>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('oracao')}
            className={cn(
              'min-h-[40px] rounded-full border px-4 text-sm transition-colors',
              tab === 'oracao'
                ? 'border-white/25 bg-white/[0.09] text-text'
                : 'border-stroke bg-surface-light/40 text-muted hover:text-text',
            )}
          >
            Pedidos de oração ({prayers.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('visita')}
            className={cn(
              'min-h-[40px] rounded-full border px-4 text-sm transition-colors',
              tab === 'visita'
                ? 'border-white/25 bg-white/[0.09] text-text'
                : 'border-stroke bg-surface-light/40 text-muted hover:text-text',
            )}
          >
            Solicitações de visita ({visits.length})
          </button>
        </div>

        <StatusFilterBar value={statusFilter} onChange={setStatusFilter} />
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="py-10 text-center text-sm text-muted">Carregando…</p>
        ) : tab === 'oracao' ? (
          <PrayerList items={filteredPrayers} onRefresh={() => void loadAll()} />
        ) : (
          <VisitList items={filteredVisits} onRefresh={() => void loadAll()} />
        )}
      </div>
    </main>
  )
}

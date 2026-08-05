import { supabase } from './supabase'
import type { PrayerRequestRecord, SubmissionStatus, VisitRequestRecord } from '@/types'

interface PrayerRow {
  id: string
  created_at: string
  updated_at: string
  name: string | null
  whatsapp: string | null
  request: string
  confidential: boolean
  status: SubmissionStatus
  assigned_to: string | null
  internal_notes: string | null
}

interface VisitRow {
  id: string
  created_at: string
  updated_at: string
  name: string
  whatsapp: string | null
  visit_date: string | null
  people_count: number
  bringing_children: boolean
  notes: string | null
  status: SubmissionStatus
  assigned_to: string | null
  internal_notes: string | null
}

function mapPrayer(row: PrayerRow): PrayerRequestRecord {
  return {
    id: row.id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    name: row.name,
    whatsapp: row.whatsapp,
    request: row.request,
    confidential: row.confidential,
    status: row.status,
    assignedTo: row.assigned_to,
    internalNotes: row.internal_notes,
  }
}

function mapVisit(row: VisitRow): VisitRequestRecord {
  return {
    id: row.id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    name: row.name,
    whatsapp: row.whatsapp,
    visitDate: row.visit_date,
    peopleCount: row.people_count,
    bringingChildren: row.bringing_children,
    notes: row.notes,
    status: row.status,
    assignedTo: row.assigned_to,
    internalNotes: row.internal_notes,
  }
}

export async function fetchPrayerRequests(): Promise<PrayerRequestRecord[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('prayer_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (error || !data) return []
  return (data as PrayerRow[]).map(mapPrayer)
}

export async function fetchVisitRequests(): Promise<VisitRequestRecord[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('visit_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (error || !data) return []
  return (data as VisitRow[]).map(mapVisit)
}

export interface SubmissionUpdate {
  status: SubmissionStatus
  assignedTo: string | null
  internalNotes: string | null
}

export async function updatePrayerRequest(id: string, update: SubmissionUpdate): Promise<boolean> {
  if (!supabase) return false
  const { error } = await supabase
    .from('prayer_requests')
    .update({ status: update.status, assigned_to: update.assignedTo, internal_notes: update.internalNotes })
    .eq('id', id)
  return !error
}

export async function updateVisitRequest(id: string, update: SubmissionUpdate): Promise<boolean> {
  if (!supabase) return false
  const { error } = await supabase
    .from('visit_requests')
    .update({ status: update.status, assigned_to: update.assignedTo, internal_notes: update.internalNotes })
    .eq('id', id)
  return !error
}

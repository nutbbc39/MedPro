import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Drug } from '../types'

interface DrugFilters {
  deptId?: string
  search?: string
  status?: string
  tag?: string
}

export function useDrugs(filters: DrugFilters = {}) {
  return useQuery<Drug[]>({
    queryKey: ['drugs', filters],
    queryFn: async () => {
      let q = supabase.from('drugs').select('*, department:departments(id, code, name, accent, icon)')

      if (filters.deptId) q = q.or(`dept_ids.cs.{${filters.deptId}},dept_id.eq.${filters.deptId}`)
      if (filters.status) q = q.eq('status', filters.status)
      if (filters.search) {
        const s = filters.search.toLowerCase()
        q = q.or(`generic.ilike.%${s}%,trade.ilike.%${s}%,class.ilike.%${s}%,indication.ilike.%${s}%`)
      }
      if (filters.tag) q = q.contains('tags', [filters.tag])

      const { data, error } = await q.order('generic')
      if (error) throw error
      return data as Drug[]
    },
  })
}

export function useDrug(id: string | undefined) {
  return useQuery<Drug | null>({
    queryKey: ['drug', id],
    queryFn: async () => {
      if (!id) return null
      const { data, error } = await supabase
        .from('drugs')
        .select('*, department:departments(id, code, name, accent, icon)')
        .eq('id', id)
        .single()
      if (error) throw error
      return data as Drug
    },
    enabled: !!id,
  })
}

export function useCreateDrug() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (drug: Omit<Drug, 'created_at' | 'updated_at' | 'department'>) => {
      const { data, error } = await (supabase.from('drugs') as any).insert(drug).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drugs'] }),
  })
}

export function useUpdateDrug() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Drug> & { id: string }) => {
      const { department: _, ...safeUpdates } = updates as any
      const { data, error } = await (supabase.from('drugs') as any).update(safeUpdates).eq('id', id).select().single()
      if (error) throw error
      return data
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ['drugs'] })
      qc.invalidateQueries({ queryKey: ['drug', vars.id] })
    },
  })
}

export function useDeleteDrug() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('drugs').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['drugs'] }),
  })
}

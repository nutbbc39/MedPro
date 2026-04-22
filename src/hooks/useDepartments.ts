import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Department } from '../types'

export function useDepartments(hospitalId?: string) {
  return useQuery<Department[]>({
    queryKey: ['departments', hospitalId],
    queryFn: async () => {
      let query = supabase.from('departments').select('*, drugs(count)').order('name')
      if (hospitalId) query = query.eq('hospital_id', hospitalId)
      const { data, error } = await query
      if (error) throw error
      return (data as any[]).map((d) => ({
        ...d,
        drug_count: d.drugs?.[0]?.count ?? 0,
        drugs: undefined,
      })) as Department[]
    },
  })
}

export function useCreateDepartment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (dept: Omit<Department, 'drug_count' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await (supabase.from('departments') as any).insert(dept).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['departments'] }),
  })
}

export function useUpdateDepartment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Department> & { id: string }) => {
      const { drug_count: _, ...safeUpdates } = updates as any
      const { data, error } = await (supabase.from('departments') as any).update(safeUpdates).eq('id', id).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['departments'] }),
  })
}

export function useDeleteDepartment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('departments').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['departments'] }),
  })
}

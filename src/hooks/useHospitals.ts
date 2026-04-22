import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Hospital } from '../types'

export function useHospitals() {
  return useQuery<Hospital[]>({
    queryKey: ['hospitals'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('hospitals')
        .select('*')
        .order('name')
      if (error) throw error
      return data as Hospital[]
    },
  })
}

export function useCreateHospital() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (hospital: Omit<Hospital, 'created_at' | 'updated_at'>) => {
      const { data, error } = await (supabase.from('hospitals') as any).insert(hospital).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['hospitals'] }),
  })
}

export function useUpdateHospital() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Hospital> & { id: string }) => {
      const { data, error } = await (supabase.from('hospitals') as any).update(updates).eq('id', id).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['hospitals'] }),
  })
}

export function useDeleteHospital() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('hospitals').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['hospitals'] }),
  })
}

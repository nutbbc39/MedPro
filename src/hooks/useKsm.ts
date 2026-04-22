import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { KsmNote } from '../types'

export function useKsm(drugId: string | undefined) {
  return useQuery<KsmNote | null>({
    queryKey: ['ksm', drugId],
    queryFn: async () => {
      if (!drugId) return null
      const { data, error } = await supabase
        .from('ksm_notes')
        .select('*')
        .eq('drug_id', drugId)
        .maybeSingle()
      if (error) throw error
      return data as KsmNote | null
    },
    enabled: !!drugId,
  })
}

export function useUpsertKsm() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (note: Omit<KsmNote, 'id' | 'updated_at'>) => {
      const { data, error } = await (supabase.from('ksm_notes') as any)
        .upsert({ ...note, updated_at: new Date().toISOString() }, { onConflict: 'drug_id' })
        .select()
        .single()
      if (error) throw error
      return data
    },
    onSuccess: (_data, vars) => qc.invalidateQueries({ queryKey: ['ksm', vars.drug_id] }),
  })
}

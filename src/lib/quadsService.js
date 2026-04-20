import { supabase } from './supabase';

export async function fetchQuads() {
  const { data, error } = await supabase
    .from('quads')
    .select('*')
    .eq('is_available', true)
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data;
}

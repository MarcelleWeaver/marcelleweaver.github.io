import { type QueryData } from '@supabase/supabase-js';
import { supabase } from '../utils/supabase';

const dataQuery = supabase.from('tableName').select();
export type Data = QueryData<typeof dataQuery>[number];

export async function fetchData(tableName : string): Promise<Data[]> {
  const { data, error } = await dataQuery;
  if (error) throw new Error(error.message);
  return data ?? [];
}

import { createClient } from '@supabase/supabase-js';
// console.log('Available env keys:', Object.keys(import.meta.env))
// console.log('PUBLIC_SUPABASE_URL:', import.meta.env.PUBLIC_SUPABASE_URL)
// console.log('VITE_SUPABASE_URL:', import.meta.env.VITE_SUPABASE_URL)
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);
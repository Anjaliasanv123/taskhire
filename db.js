import { createClient } from '@supabase/supabase-js';

export function db() {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
}

// Throw on database errors so they are never silently ignored.
export function check({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}

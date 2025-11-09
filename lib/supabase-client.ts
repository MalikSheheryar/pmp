import { createBrowserClient } from '@supabase/ssr'

// IMPORTANT: Replace these with YOUR ACTUAL Supabase credentials from https://app.supabase.com
// These are placeholders - DO NOT use in production
const SUPABASE_URL = 'https://drxdmvczvtegjntrbrnd.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRyeGRtdmN6dnRlZ2pudHJicm5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2NjA5ODIsImV4cCI6MjA3ODIzNjk4Mn0.goPW_gFOdnM82FvRf4EYVzAilH2RrncpN-3EgRYLFmk'

export const supabase = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Helper function to check if Supabase is configured
export const isSupabaseConfigured = () => {
  return (
    SUPABASE_URL !== 'https://your-project.supabase.co' &&
    SUPABASE_ANON_KEY !== 'your-anon-key-here'
  )
}

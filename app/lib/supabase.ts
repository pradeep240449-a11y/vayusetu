import { createClient } from '@supabase/supabase-js'

// Replace with your actual URL and Key from the Supabase dashboard
const supabaseUrl = 'https://cyixacncmzwbdnsmynhh.supabase.co/rest/v1/'
const supabaseAnonKey = 'sb_publishable_YNjwD7XLX8Jhl1KGUeHtaQ_jygMps5S'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
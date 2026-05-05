import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gwodksabfcwntcknlnoj.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd3b2Rrc2FiZmN3bnRja25sbm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4ODk5ODIsImV4cCI6MjA5MzQ2NTk4Mn0.GBJpYdQwlN1SALYUw_fw5akAh4As3kts0t9J0YaoyMo'

export const supabase = createClient(supabaseUrl, supabaseKey)

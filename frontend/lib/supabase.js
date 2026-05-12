import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://nydmrgqceszxqkgjblmj.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im55ZG1yZ3FjZXN6eHFrZ2pibG1qIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODA2NTQwNSwiZXhwIjoyMDkzNjQxNDA1fQ.nvzwqm6rHYnXpCgyO2Sjx6z8IegkH2CUZ8OLQtHgkIc"

export const supabase = createClient(supabaseUrl, supabaseKey)
/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

// Estas variables deben configurarse en el entorno (Ej. panel de Secrets o .env)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://bzdmqqffdfwrcasnhaeh.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ6ZG1xcWZmZGZ3cmNhc25oYWVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyMjgwNjcsImV4cCI6MjA5MzgwNDA2N30.AloCNkZuOqLJfdAWp5Epjv48-obe6pr2XpdaLy9CDPs';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

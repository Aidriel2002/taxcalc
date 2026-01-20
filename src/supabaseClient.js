import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jwgrcdwerjlgwfkdolem.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp3Z3JjZHdlcmpsZ3dma2RvbGVtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5NjUzNzQsImV4cCI6MjA3OTU0MTM3NH0.7OIVk5zv0n-5uCXm8hdCvd5atdNVkUYlUfUwbpDQJTo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
// Supabase client initialization
// Replace the values below with your credentials from .env.example

const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

if (typeof supabase !== 'undefined') {
    const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    window.db = supabaseClient;
} else {
    console.warn('Supabase library not loaded. Please check your script order.');
}

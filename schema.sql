-- ==========================================
-- DERMA AI LABS | ACCURATE SQL SCHEMA
-- Copy & Paste this into the Supabase SQL Editor
-- ==========================================

-- 1. CONTACTS TABLE (For user inquiries)
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL
);

-- 2. SKIN PROFILES TABLE (For quiz statistics)
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.skin_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    skin_type TEXT NOT NULL,
    primary_concern TEXT NOT NULL,
    sun_exposure TEXT NOT NULL,
    budget_tier TEXT NOT NULL
);

-- 3. ENABLE ROW LEVEL SECURITY (RLS)
-- ------------------------------------------
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skin_profiles ENABLE ROW LEVEL SECURITY;

-- 4. PERMISSIONS (Allow anyone to send data, but not read it)
-- ------------------------------------------

-- Allow public anonymous inserts into 'contacts'
CREATE POLICY "Public can send inquiries" 
ON public.contacts 
FOR INSERT 
WITH CHECK (true);

-- Allow public anonymous inserts into 'skin_profiles'
CREATE POLICY "Public can save diagnostic results" 
ON public.skin_profiles 
FOR INSERT 
WITH CHECK (true);

-- Allow admins to read all (Optional: replace 'authenticated' with specific role if needed)
CREATE POLICY "Admins can view inquiries"
ON public.contacts
FOR SELECT
USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can view profiles"
ON public.skin_profiles
FOR SELECT
USING (auth.role() = 'authenticated');

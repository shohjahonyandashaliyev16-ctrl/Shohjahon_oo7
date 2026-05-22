-- Supabase Database SQL Script
-- Run this in your Supabase SQL Editor to set up the database and storage tables.

-- 1. Create the projects table
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    long_description TEXT,
    category TEXT NOT NULL,
    category_label TEXT,
    cover_image TEXT,
    before_image_url TEXT,
    client TEXT,
    year INTEGER DEFAULT extract(year from current_date),
    prompt TEXT,
    workflow TEXT[] DEFAULT '{}',
    behance_link TEXT,
    dribbble_link TEXT,
    images TEXT[] DEFAULT '{}',
    ai_tools TEXT[] DEFAULT '{}',
    colors TEXT[] DEFAULT '{}',
    typography TEXT[] DEFAULT '{}',
    published BOOLEAN DEFAULT false,
    tools TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS) on projects table
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Allow public reads to published projects
CREATE POLICY "Allow public read-only access to published projects" 
ON public.projects FOR SELECT 
USING (published = true);

-- Allow authenticated users (admin) full access to projects table
CREATE POLICY "Allow admin full access to projects" 
ON public.projects FOR ALL 
TO authenticated 
USING (true) 
WITH CHECK (true);

-- 2. Configure Storage Bucket for Portfolio Media
-- Log in to your Supabase Console, navigate to Storage, and create a public bucket named "portfolio".
-- Then run these queries to allow admin uploads:

-- Allow public read access to portfolio bucket
CREATE POLICY "Allow public read access to portfolio bucket"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio');

-- Allow authenticated admins to upload/edit/delete files in portfolio bucket
CREATE POLICY "Allow admin to upload to portfolio bucket"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'portfolio');

CREATE POLICY "Allow admin to update files in portfolio bucket"
ON storage.objects FOR UPDATE
TO authenticated
WITH CHECK (bucket_id = 'portfolio');

CREATE POLICY "Allow admin to delete files in portfolio bucket"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'portfolio');

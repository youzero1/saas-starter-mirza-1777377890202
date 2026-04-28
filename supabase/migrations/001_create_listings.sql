-- Run this SQL in your Supabase SQL Editor or via the Database panel
-- to create the listings table and set up Row Level Security.

CREATE TABLE IF NOT EXISTS listings (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  title       TEXT NOT NULL,
  description TEXT NOT NULL,
  skills      TEXT NOT NULL,
  location    TEXT,
  website     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon) to read all listings
CREATE POLICY "listings_anon_select"
  ON listings
  FOR SELECT
  TO anon
  USING (true);

-- Allow anyone (anon) to insert new listings
CREATE POLICY "listings_anon_insert"
  ON listings
  FOR INSERT
  TO anon
  WITH CHECK (true);

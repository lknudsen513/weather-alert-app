-- =====================================================
-- Weather Alerts App - Supabase Database Setup
-- =====================================================
-- Run this script in your Supabase SQL Editor
-- (Dashboard → SQL Editor → New Query → Paste → Run)
-- =====================================================

-- Create the alert_searches table to store search history
CREATE TABLE IF NOT EXISTS alert_searches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  zip_code VARCHAR(5) NOT NULL,
  search_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  alerts_found INTEGER DEFAULT 0,
  alert_types TEXT[] DEFAULT ARRAY[]::TEXT[]
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_alert_searches_zip_code 
  ON alert_searches(zip_code);

CREATE INDEX IF NOT EXISTS idx_alert_searches_timestamp 
  ON alert_searches(search_timestamp DESC);

-- Enable Row Level Security (RLS) for security
ALTER TABLE alert_searches ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (for re-running the script)
DROP POLICY IF EXISTS "Allow public inserts" ON alert_searches;
DROP POLICY IF EXISTS "Allow public reads" ON alert_searches;

-- Create policy to allow anyone to insert searches (no auth required)
CREATE POLICY "Allow public inserts" 
  ON alert_searches
  FOR INSERT 
  TO anon
  WITH CHECK (true);

-- Create policy to allow anyone to read searches
CREATE POLICY "Allow public reads" 
  ON alert_searches
  FOR SELECT 
  TO anon
  USING (true);

-- Optional: Create a view for search statistics
CREATE OR REPLACE VIEW alert_search_stats AS
SELECT 
  zip_code,
  COUNT(*) as search_count,
  MAX(search_timestamp) as last_search,
  AVG(alerts_found) as avg_alerts,
  array_agg(DISTINCT unnested_types) as all_alert_types
FROM 
  alert_searches,
  UNNEST(alert_types) as unnested_types
GROUP BY 
  zip_code
ORDER BY 
  search_count DESC;

-- Verify the table was created successfully
SELECT 
  'Table created successfully!' as status,
  COUNT(*) as row_count 
FROM alert_searches;

-- Display table structure
SELECT 
  column_name,
  data_type,
  is_nullable
FROM 
  information_schema.columns
WHERE 
  table_name = 'alert_searches'
ORDER BY 
  ordinal_position;

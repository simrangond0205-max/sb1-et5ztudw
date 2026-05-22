/*
  # Create NGO Website Tables

  1. New Tables
    - `volunteers`
      - `id` (uuid, primary key)
      - `full_name` (text, not null)
      - `email` (text, not null)
      - `phone` (text)
      - `interest_area` (text)
      - `message` (text)
      - `created_at` (timestamptz, default now())
    - `donations`
      - `id` (uuid, primary key)
      - `donor_name` (text, not null)
      - `email` (text, not null)
      - `amount` (numeric, not null)
      - `message` (text)
      - `created_at` (timestamptz, default now())
    - `campaign_signups`
      - `id` (uuid, primary key)
      - `campaign_name` (text, not null)
      - `full_name` (text, not null)
      - `email` (text, not null)
      - `phone` (text)
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on all tables
    - Add INSERT policy for authenticated users on all tables
    - Add SELECT policy for authenticated users to read their own data
*/

CREATE TABLE IF NOT EXISTS volunteers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  interest_area text DEFAULT '',
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit volunteer form"
  ON volunteers FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read own volunteer data"
  ON volunteers FOR SELECT
  TO authenticated
  USING (auth.uid()::text = email);

CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text NOT NULL,
  email text NOT NULL,
  amount numeric NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit donation"
  ON donations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read own donations"
  ON donations FOR SELECT
  TO authenticated
  USING (auth.uid()::text = email);

CREATE TABLE IF NOT EXISTS campaign_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_name text NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE campaign_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can sign up for campaigns"
  ON campaign_signups FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read own campaign signups"
  ON campaign_signups FOR SELECT
  TO authenticated
  USING (auth.uid()::text = email);

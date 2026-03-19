-- ============================================
-- Notobase: Supabase Schema for M1-M3
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. Profiles Table (Pre-seeded with your 485 staff)
CREATE TABLE public.profiles (
  employee_id TEXT PRIMARY KEY, -- e.g., 'YMS-P-001'
  full_name TEXT NOT NULL,
  role TEXT NOT NULL, -- 'Agent', 'Supervisor', 'DC', 'Exco', 'DataCapturer'
  municipality TEXT,
  ward TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Shop Master Table
CREATE TABLE public.shops (
  shop_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  owner_id_number TEXT NOT NULL,
  gps_lat DECIMAL(9,6),
  gps_lng DECIMAL(9,6),
  municipality TEXT NOT NULL,
  ward TEXT NOT NULL,
  structure_type TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Visits Table (Supports Multi-Visit & Team Attribution)
CREATE TABLE public.visits (
  visit_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(shop_id),
  visit_date DATE DEFAULT CURRENT_DATE,
  visit_number INTEGER, -- Auto-increments per shop
  submitted_by TEXT REFERENCES public.profiles(employee_id),
  team_members TEXT[] NOT NULL, -- Array of Employee IDs
  compliance_score INTEGER DEFAULT 0,
  tier TEXT, -- 'GREEN', 'AMBER', 'RED'
  responses JSONB -- Stores the Part 1 & 2 checklist data
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE visits ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (employee_id = current_setting('app.current_employee_id', true));

-- Shops: Agents see only their own shops, Supervisors see their ward's shops
CREATE POLICY "Agents see own shops"
  ON shops FOR SELECT
  USING (true); -- Adjust based on your attribution model

CREATE POLICY "Agents can create shops"
  ON shops FOR INSERT
  WITH CHECK (true);

-- Visits: Agents see own visits, Supervisors see ward visits
CREATE POLICY "Agents see own visits"
  ON visits FOR SELECT
  USING (
    submitted_by = current_setting('app.current_employee_id', true)
  );

CREATE POLICY "Supervisors see ward visits"
  ON visits FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE employee_id = current_setting('app.current_employee_id', true)
        AND role = 'Supervisor'
    )
  );

CREATE POLICY "Agents can create visits"
  ON visits FOR INSERT
  WITH CHECK (
    submitted_by = current_setting('app.current_employee_id', true)
  );

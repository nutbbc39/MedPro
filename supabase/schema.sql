-- ============================================================
-- MedGuide Pro — Supabase Schema
-- รันใน Supabase SQL Editor ทีละ section
-- ============================================================

-- 1. HOSPITALS
CREATE TABLE IF NOT EXISTS hospitals (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sub TEXT,
  color TEXT,
  img TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. DEPARTMENTS
CREATE TABLE IF NOT EXISTS departments (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  accent TEXT,
  icon TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. DRUGS
CREATE TABLE IF NOT EXISTS drugs (
  id TEXT PRIMARY KEY,
  generic TEXT NOT NULL,
  trade TEXT,
  class TEXT NOT NULL,
  indication TEXT,
  dept_id TEXT REFERENCES departments(id) ON DELETE SET NULL,
  strength TEXT,
  color TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('verified', 'new', 'draft')),
  guideline TEXT,
  tags TEXT[],
  half_life TEXT,
  excretion TEXT,
  onset TEXT,
  key_fact TEXT,
  img TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- 4. GUIDELINES
CREATE TABLE IF NOT EXISTS guidelines (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  org TEXT,
  year INTEGER,
  depts TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. DRUG ↔ GUIDELINE (many-to-many)
CREATE TABLE IF NOT EXISTS drug_guidelines (
  drug_id TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  guideline_id TEXT NOT NULL REFERENCES guidelines(id) ON DELETE CASCADE,
  PRIMARY KEY (drug_id, guideline_id)
);

-- 6. KEY SELLING MESSAGES (private, MedRep only)
CREATE TABLE IF NOT EXISTS ksm_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  drug_id TEXT NOT NULL REFERENCES drugs(id) ON DELETE CASCADE,
  pitch TEXT,
  competitors JSONB,
  objections JSONB,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. USER PROFILES (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  company TEXT,
  role TEXT NOT NULL DEFAULT 'medrep' CHECK (role IN ('medrep', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name, company, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'name',
    NEW.raw_user_meta_data->>'company',
    COALESCE(NEW.raw_user_meta_data->>'role', 'medrep')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- updated_at TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER hospitals_updated_at BEFORE UPDATE ON hospitals
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER departments_updated_at BEFORE UPDATE ON departments
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER drugs_updated_at BEFORE UPDATE ON drugs
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER guidelines_updated_at BEFORE UPDATE ON guidelines
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER ksm_notes_updated_at BEFORE UPDATE ON ksm_notes
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- HOSPITALS: อ่านได้ทุกคน, เขียนได้เฉพาะ admin
ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "hospitals_read_all" ON hospitals FOR SELECT USING (true);
CREATE POLICY "hospitals_admin_write" ON hospitals FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- DEPARTMENTS
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "departments_read_all" ON departments FOR SELECT USING (true);
CREATE POLICY "departments_admin_write" ON departments FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- DRUGS
ALTER TABLE drugs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "drugs_read_all" ON drugs FOR SELECT USING (true);
CREATE POLICY "drugs_admin_write" ON drugs FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- GUIDELINES
ALTER TABLE guidelines ENABLE ROW LEVEL SECURITY;
CREATE POLICY "guidelines_read_all" ON guidelines FOR SELECT USING (true);
CREATE POLICY "guidelines_admin_write" ON guidelines FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- DRUG_GUIDELINES
ALTER TABLE drug_guidelines ENABLE ROW LEVEL SECURITY;
CREATE POLICY "drug_guidelines_read_all" ON drug_guidelines FOR SELECT USING (true);
CREATE POLICY "drug_guidelines_admin_write" ON drug_guidelines FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- KSM_NOTES: เฉพาะ user ที่ login แล้วอ่านได้, admin เขียนได้
ALTER TABLE ksm_notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ksm_authenticated_read" ON ksm_notes FOR SELECT
  USING (auth.uid() IS NOT NULL);
CREATE POLICY "ksm_admin_write" ON ksm_notes FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- PROFILES: ดูได้เฉพาะของตัวเอง, admin ดูได้ทุก row
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles_read_own" ON profiles FOR SELECT
  USING (id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  USING (id = auth.uid());

-- ============================================================
-- MedGuide Pro — Seed Data (Initial data from prototype)
-- ============================================================

-- HOSPITALS
INSERT INTO hospitals (id, name, sub, color, img) VALUES
  ('siriraj', 'Siriraj Hospital', 'Bangkok', '#00346f', 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&q=75&auto=format&fit=crop'),
  ('chula', 'King Chulalongkorn Memorial', 'Bangkok', '#004a99', 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=75&auto=format&fit=crop'),
  ('ramathibodi', 'Ramathibodi Hospital', 'Bangkok', '#1f5a7a', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=75&auto=format&fit=crop'),
  ('bumrungrad', 'Bumrungrad International', 'Bangkok', '#00573a', 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&q=75&auto=format&fit=crop'),
  ('bangkok', 'Bangkok Hospital', 'BDMS', '#a8571f', 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=75&auto=format&fit=crop'),
  ('phramongkutklao', 'Phramongkutklao Hospital', 'Bangkok', '#6b3faa', 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=75&auto=format&fit=crop')
ON CONFLICT (id) DO NOTHING;

-- DEPARTMENTS
INSERT INTO departments (id, code, name, accent, icon) VALUES
  ('cv',   'CV',  'Cardiovascular',    '#00346f', 'heart'),
  ('im',   'IM',  'Internal Medicine', '#4b6079', 'stethoscope'),
  ('icu',  'ICU', 'ICU / ER',          '#ba1a1a', 'pulse'),
  ('sx',   'SX',  'Surgery',           '#00573a', 'scalpel'),
  ('onc',  'ONC', 'Oncology',          '#6b3faa', 'cells'),
  ('endo', 'END', 'Endocrine',         '#a8571f', 'gland'),
  ('neur', 'NEU', 'Neurology',         '#1f5a7a', 'brain'),
  ('obgy', 'OB',  'Ob/Gyn',            '#a84071', 'ob')
ON CONFLICT (id) DO NOTHING;

-- GUIDELINES
INSERT INTO guidelines (id, title, org, year, depts) VALUES
  ('esc-af-2023',   '2023 ESC Atrial Fibrillation',          'ESC',     2023, ARRAY['cv']),
  ('esc-hf-2023',   '2023 ESC Heart Failure Focused Update', 'ESC',     2023, ARRAY['cv']),
  ('acc-lipid-2023','2023 ACC/AHA Blood Cholesterol',         'ACC/AHA', 2023, ARRAY['cv']),
  ('esh-htn-2024',  '2024 ESH Hypertension',                 'ESH',     2024, ARRAY['cv']),
  ('esc-acs-2023',  '2023 ESC Acute Coronary Syndromes',     'ESC',     2023, ARRAY['cv'])
ON CONFLICT (id) DO NOTHING;

-- DRUGS (CV catalog — 8 drugs)
INSERT INTO drugs (id, generic, trade, class, indication, dept_id, strength, color, status, guideline, tags, half_life, excretion, onset, key_fact, img) VALUES
  (
    'amlo', 'Amlodipine', 'Norvasc', 'Calcium Channel Blocker',
    'Hypertension, Chronic stable angina', 'cv', '5 mg · 10 mg tablet',
    '#00346f', 'verified', '2024 ESH',
    ARRAY['Hypertension', 'DHP-CCB', 'Once daily'],
    '30–50 h', 'Hepatic', '24–48 h',
    'No dose adjustment in mild-to-moderate renal impairment.',
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=75&auto=format&fit=crop'
  ),
  (
    'ator', 'Atorvastatin', 'Lipitor', 'HMG-CoA Reductase Inhibitor',
    'Dyslipidemia, ASCVD prevention', 'cv', '10 / 20 / 40 / 80 mg',
    '#1f5a7a', 'verified', '2023 ACC/AHA',
    ARRAY['Statin', 'High-intensity', 'Lipid'],
    '14 h (parent)', 'Biliary', '2 weeks',
    'High-intensity statin at 40–80 mg — LDL-C reduction ≥ 50%.',
    'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&q=75&auto=format&fit=crop'
  ),
  (
    'rivar', 'Rivaroxaban', 'Xarelto', 'Direct Factor Xa Inhibitor (DOAC)',
    'NVAF, VTE treatment & prophylaxis', 'cv', '10 / 15 / 20 mg',
    '#004a99', 'verified', '2023 ESC AF',
    ARRAY['DOAC', 'Anticoagulant', 'AFib'],
    '5–9 h', 'Renal 36%', '2–4 h',
    'Take 15/20 mg with food — bioavailability ↑ to ~100%.',
    'https://images.unsplash.com/photo-1550572017-edd951b55104?w=500&q=75&auto=format&fit=crop'
  ),
  (
    'apix', 'Apixaban', 'Eliquis', 'Direct Factor Xa Inhibitor (DOAC)',
    'NVAF, VTE treatment', 'cv', '2.5 / 5 mg',
    '#003a7a', 'verified', '2023 ESC AF',
    ARRAY['DOAC', 'Anticoagulant', 'BID'],
    '12 h', 'Renal 27%', '3–4 h',
    'Preferred DOAC in CrCl 15–29 mL/min among Factor Xa inhibitors.',
    'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=500&q=75&auto=format&fit=crop'
  ),
  (
    'bisop', 'Bisoprolol', 'Concor', 'β1-Selective Beta Blocker',
    'HFrEF, Hypertension, Post-MI', 'cv', '1.25 / 2.5 / 5 / 10 mg',
    '#10253d', 'verified', '2023 ESC HF',
    ARRAY['Beta-blocker', 'HFrEF', 'GDMT'],
    '10–12 h', 'Renal 50%', '1–2 h',
    'Start 1.25 mg daily in HFrEF — titrate every 2 weeks.',
    'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=75&auto=format&fit=crop'
  ),
  (
    'sacu', 'Sacubitril/Valsartan', 'Entresto', 'ARNI',
    'HFrEF (NYHA II–IV)', 'cv', '24/26 · 49/51 · 97/103 mg',
    '#00346f', 'new', '2023 ESC HF',
    ARRAY['ARNI', 'HFrEF', 'Pillar'],
    '9.9 h (valsartan)', 'Renal & biliary', '30 min',
    'Washout 36 h from any ACEi before initiating — angioedema risk.',
    'https://images.unsplash.com/photo-1550572017-37b6717bed07?w=500&q=75&auto=format&fit=crop'
  ),
  (
    'dapa', 'Dapagliflozin', 'Forxiga', 'SGLT2 Inhibitor',
    'HFrEF, HFpEF, CKD, T2DM', 'cv', '10 mg tablet',
    '#00573a', 'new', '2023 ESC HF',
    ARRAY['SGLT2i', 'Pillar', 'HF'],
    '12.9 h', 'Renal 75%', '1–2 h',
    'No dose titration required — 10 mg once daily across indications.',
    'https://images.unsplash.com/photo-1563213126-a4273aed2016?w=500&q=75&auto=format&fit=crop'
  ),
  (
    'clopi', 'Clopidogrel', 'Plavix', 'P2Y12 Inhibitor',
    'ACS, PCI, Secondary prevention', 'cv', '75 / 300 mg',
    '#4b6079', 'verified', '2023 ESC ACS',
    ARRAY['Antiplatelet', 'DAPT', 'Prodrug'],
    '6 h (active)', 'Hepatic (CYP2C19)', '2 h (post-load)',
    'CYP2C19 poor metabolizers → consider ticagrelor or prasugrel.',
    'https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=500&q=75&auto=format&fit=crop'
  )
ON CONFLICT (id) DO NOTHING;

-- DRUG ↔ GUIDELINE links
INSERT INTO drug_guidelines (drug_id, guideline_id) VALUES
  ('amlo',  'esh-htn-2024'),
  ('ator',  'acc-lipid-2023'),
  ('rivar', 'esc-af-2023'),
  ('apix',  'esc-af-2023'),
  ('bisop', 'esc-hf-2023'),
  ('sacu',  'esc-hf-2023'),
  ('dapa',  'esc-hf-2023'),
  ('clopi', 'esc-acs-2023')
ON CONFLICT DO NOTHING;

-- KSM Note example (Bisoprolol)
INSERT INTO ksm_notes (drug_id, pitch, competitors, objections) VALUES (
  'bisop',
  'Bisoprolol offers the highest β1-selectivity among beta-blockers, reducing non-cardiac side effects. It is the only beta-blocker with three landmark mortality trials (CIBIS-II, MERIT-HF, COPERNICUS). Once-daily dosing enhances patient adherence vs. carvedilol BID.',
  '[
    {"name": "Carvedilol", "brand": "Dilatrend", "frequency": "BID", "selectivity": "Non-selective", "mortality": "34%"},
    {"name": "Metoprolol Succ.", "brand": "Betaloc ZOK", "frequency": "QD", "selectivity": "β1 selective", "mortality": "34%"},
    {"name": "Nebivolol", "brand": "Nebilet", "frequency": "QD", "selectivity": "β1 selective", "mortality": "No data"}
  ]',
  '[
    {"question": "We already use metoprolol", "answer": "Bisoprolol has higher β1-selectivity (11:1 vs 1.9:1), meaning fewer pulmonary and metabolic side effects, particularly beneficial in COPD or diabetes patients."},
    {"question": "What about bradycardia?", "answer": "Target heart rate ≥55 bpm is the safety threshold. Bisoprolol''s slow titration protocol (2-week intervals) minimizes bradycardia risk."},
    {"question": "Cost?", "answer": "Bisoprolol is available as generic at competitive pricing. The once-daily dosing reduces pill burden and improves adherence, reducing long-term hospitalization costs."}
  ]'
) ON CONFLICT DO NOTHING;

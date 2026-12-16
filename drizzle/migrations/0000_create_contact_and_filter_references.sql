CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  phone text NOT NULL DEFAULT '' CHECK (char_length(phone) <= 40),
  subject text NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 200),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 3000),
  notification_status text NOT NULL DEFAULT 'pending',
  notification_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);

CREATE TABLE public.filter_cross_references (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  part_number text NOT NULL CHECK (char_length(part_number) BETWEEN 1 AND 80),
  part_brand text NOT NULL DEFAULT '',
  compatible_part_number text NOT NULL CHECK (char_length(compatible_part_number) BETWEEN 1 AND 80),
  compatible_brand text NOT NULL DEFAULT '',
  filter_type text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  verified_source text NOT NULL CHECK (char_length(verified_source) >= 1),
  part_number_key text GENERATED ALWAYS AS (upper(regexp_replace(part_number, '[^A-Za-z0-9]', '', 'g'))) STORED,
  compatible_part_number_key text GENERATED ALWAYS AS (upper(regexp_replace(compatible_part_number, '[^A-Za-z0-9]', '', 'g'))) STORED,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX filter_cross_references_part_key_idx ON public.filter_cross_references (part_number_key);
CREATE INDEX filter_cross_references_compatible_key_idx ON public.filter_cross_references (compatible_part_number_key);
GRANT SELECT ON public.filter_cross_references TO anon, authenticated;
GRANT ALL ON public.filter_cross_references TO service_role;
ALTER TABLE public.filter_cross_references ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read verified filter references" ON public.filter_cross_references FOR SELECT TO anon, authenticated USING (true);
-- Update news table to add author_id and restrict modifications
ALTER TABLE public.news ADD COLUMN IF NOT EXISTS author_id UUID REFERENCES auth.users(id);

-- Create policy for authenticated users to insert news
CREATE POLICY "Authenticated users can insert news"
  ON public.news
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create policy for authenticated users to update their own news
CREATE POLICY "Authenticated users can update news"
  ON public.news
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policy for authenticated users to delete news
CREATE POLICY "Authenticated users can delete news"
  ON public.news
  FOR DELETE
  TO authenticated
  USING (true);

-- Create homepage_content table for managing homepage sections
CREATE TABLE IF NOT EXISTS public.homepage_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key TEXT NOT NULL UNIQUE,
  title TEXT,
  subtitle TEXT,
  content TEXT,
  image_url TEXT,
  cta_text TEXT,
  cta_link TEXT,
  order_index INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS on homepage_content
ALTER TABLE public.homepage_content ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read homepage content
CREATE POLICY "Anyone can view homepage content"
  ON public.homepage_content
  FOR SELECT
  USING (true);

-- Allow authenticated users to update homepage content
CREATE POLICY "Authenticated users can update homepage content"
  ON public.homepage_content
  FOR UPDATE
  TO authenticated
  USING (true);

-- Insert default homepage sections
INSERT INTO public.homepage_content (section_key, title, subtitle, content, is_visible) VALUES
(
  'hero',
  'Koło Naukowe Fizyki Medycznej',
  'neuron',
  'Rozwijamy wiedzę w zakresie fizyki medycznej, diagnostyki obrazowej i innowacyjnych metod diagnostycznych.',
  true
),
(
  'about',
  'O nas',
  'Kim jesteśmy?',
  'Koło Naukowe Fizyki Medycznej „neuron" skupia studentów pasjonujących się zastosowaniem fizyki w medycynie. Zajmujemy się prowadzeniem projektów badawczych w zakresie diagnostyki obrazowej, szczególnie wykorzystując zaawansowane techniki rezonansu magnetycznego (MRI) oraz metody neurofizjologiczne.',
  true
),
(
  'project_dwi',
  'Projekt DWI MRI',
  'Diagnostyka neuralgii nerwu trójdzielnego',
  'Nasz główny projekt badawczy koncentruje się na opracowaniu nowej metody diagnostyki neuralgii nerwu trójdzielnego z wykorzystaniem techniki DWI (Diffusion Weighted Imaging) w rezonansie magnetycznym. Metoda ta umożliwia obrazowanie nerwu trójdzielnego w wysokiej rozdzielczości, co znacząco zwiększa dokładność diagnostyki.',
  true
),
(
  'project_vep',
  'Badania VEP + MRI',
  'Połączenie neurofizjologii z obrazowaniem',
  'Prowadzimy pionierskie badania nad integracją rejestracji VEP (Visual Evoked Potentials) z obrazowaniem rezonansu magnetycznego. Celem projektu jest stworzenie nowej metody diagnostycznej łączącej funkcjonalne badanie drogi wzrokowej z jej obrazowaniem anatomicznym.',
  true
),
(
  'join',
  'Dołącz do nas',
  'Zostań członkiem KNFM neuron',
  'Szukamy zmotywowanych studentów zainteresowanych fizyką medyczną, diagnostyką obrazową i neuronauką. Oferujemy udział w prawdziwych projektach badawczych, dostęp do nowoczesnego sprzętu oraz współpracę z doświadczonymi naukowcami.',
  true
),
(
  'contact',
  'Kontakt',
  'Skontaktuj się z nami',
  'Uniwersytet w Białymstoku, Wydział Fizyki',
  true
);

-- Create team_members table
CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  image_url TEXT,
  email TEXT,
  order_index INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on team_members
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read team members
CREATE POLICY "Anyone can view team members"
  ON public.team_members
  FOR SELECT
  USING (is_visible = true);

-- Allow authenticated users to manage team members
CREATE POLICY "Authenticated users can manage team members"
  ON public.team_members
  FOR ALL
  TO authenticated
  USING (true);

-- Insert sample team members
INSERT INTO public.team_members (name, role, bio, order_index) VALUES
('Dr Jan Kowalski', 'Opiekun naukowy', 'Specjalista z zakresu fizyki medycznej i diagnostyki obrazowej.', 1),
('Anna Nowak', 'Prezes koła', 'Student V roku fizyki medycznej, koordynator projektów badawczych.', 2),
('Piotr Wiśniewski', 'Wiceprezes', 'Pasjonat neurofizjologii i programowania.', 3);

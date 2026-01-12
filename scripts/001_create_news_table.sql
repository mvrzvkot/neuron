-- Create news/posts table for the blog section
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  featured_image TEXT,
  author_name TEXT DEFAULT 'KNFM neuron',
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read news posts (public access)
CREATE POLICY "Anyone can view published news"
  ON public.news
  FOR SELECT
  USING (true);

-- Create an index for better query performance
CREATE INDEX IF NOT EXISTS news_published_at_idx ON public.news(published_at DESC);
CREATE INDEX IF NOT EXISTS news_slug_idx ON public.news(slug);

-- Insert some sample news posts
INSERT INTO public.news (title, slug, excerpt, content, featured_image) VALUES
(
  'Rozpoczęcie projektu badawczego DWI MRI',
  'rozpoczecie-projektu-dwi-mri',
  'KNFM neuron rozpoczyna innowacyjny projekt badawczy dotyczący diagnostyki neuralgii nerwu trójdzielnego.',
  'Zespół Koła Naukowego Fizyki Medycznej „neuron" z dumą ogłasza rozpoczęcie przełomowego projektu badawczego. Naszym celem jest opracowanie nowej metody diagnostyki neuralgii nerwu trójdzielnego z wykorzystaniem techniki DWI (Diffusion Weighted Imaging) w rezonansie magnetycznym.

Neuralgia nerwu trójdzielnego to schorzenie charakteryzujące się bardzo silnym, przeszywającym bólem twarzy. Dotychczasowe metody diagnostyczne nie zawsze pozwalają na precyzyjne zlokalizowanie miejsca ucisku nerwu. Nasza metoda wykorzystuje zaawansowane sekwencje DWI MRI, które umożliwiają obrazowanie nerwu trójdzielnego w wysokiej rozdzielczości.

Projekt jest realizowany we współpracy z Kliniką Neurochirurgii oraz Zakładem Radiologii. Wstępne wyniki badań są bardzo obiecujące i wskazują na możliwość znacznego zwiększenia dokładności diagnostyki.',
  '/placeholder.svg?height=600&width=1200'
),
(
  'VEP w połączeniu z MRI - nowe możliwości',
  'vep-w-polaczeniu-z-mri',
  'Badamy możliwości połączenia rejestracji potencjałów wywołanych wzrokowo z obrazowaniem rezonansu magnetycznego.',
  'Koło Naukowe Fizyki Medycznej „neuron" prowadzi pionierskie badania w zakresie integracji dwóch zaawansowanych technik diagnostycznych: VEP (Visual Evoked Potentials) oraz MRI (Magnetic Resonance Imaging).

VEP to metoda pozwalająca na ocenę funkcjonowania drogi wzrokowej poprzez rejestrację aktywności elektrycznej mózgu w odpowiedzi na bodźce wzrokowe. Połączenie tej techniki z obrazowaniem MRI otwiera zupełnie nowe możliwości w diagnostyce schorzeń neurologicznych związanych z układem wzrokowym.

Głównym wyzwaniem technicznym jest zapewnienie kompatybilności elektromagnetycznej - urządzenia do rejestracji VEP nie mogą zakłócać pracy skanera MRI i odwrotnie. Nasz zespół pracuje nad opracowaniem specjalnych protokołów pomiarowych oraz modyfikacją sprzętu.

Projekt realizujemy we współpracy z Zakładem Neurofizjologii Klinicznej oraz Zakładem Fizyki Medycznej.',
  '/placeholder.svg?height=600&width=1200'
),
(
  'Nabór nowych członków do KNFM neuron',
  'nabor-nowych-czlonkow',
  'Zapraszamy studentów zainteresowanych fizyką medyczną do dołączenia do naszego zespołu!',
  'Koło Naukowe Fizyki Medycznej „neuron" ogłasza rekrutację nowych członków! Jeśli jesteś studentem zainteresowanym fizyką medyczną, diagnostyką obrazową, neuronauką lub nowoczesnymi technologiami medycznymi - to miejsce dla Ciebie.

Co oferujemy?
• Udział w prawdziwych projektach badawczych
• Współpracę z doświadczonymi naukowcami i lekarzami
• Dostęp do nowoczesnego sprzętu diagnostycznego
• Możliwość publikacji wyników badań
• Rozwój umiejętności praktycznych i teoretycznych
• Świetną atmosferę i pasjonujący zespół

Kogo szukamy?
• Studentów wszystkich lat studiów (fizyka, medycyna, inżynieria biomedyczna, informatyka)
• Osób zainteresowanych nauką i chcących rozwijać się w obszarze fizyki medycznej
• Zmotywowanych i gotowych do nauki
• Mile widziana znajomość programowania (Python, MATLAB) oraz obsługi sprzętu pomiarowego

Pierwsze spotkanie organizacyjne odbędzie się 15 października o godzinie 17:00 w sali 304. Zapraszamy!',
  '/placeholder.svg?height=600&width=1200'
);

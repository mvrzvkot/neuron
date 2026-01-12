# KNFM "neuron" - Strona Internetowa Koła Naukowego Fizyki Medycznej

Nowoczesna strona internetowa dla Koła Naukowego Fizyki Medycznej "neuron" z systemem CMS do zarządzania treścią.

## Technologie

- **Next.js 16.0.10** - framework React
- **Supabase** - baza danych PostgreSQL + autentykacja
- **Vercel Blob** - przechowywanie plików (obrazki w postach)
- **Tailwind CSS 4** - stylowanie
- **TypeScript** - typowanie

## Struktura projektu

```
├── app/                      # Strony aplikacji (Next.js App Router)
│   ├── page.tsx             # Strona główna
│   ├── aktualnosci/         # Strona z aktualnościami (blog)
│   ├── admin/               # Panel administracyjny CMS
│   └── auth/                # Strony logowania/rejestracji
├── components/              # Komponenty React
│   ├── sections/           # Sekcje strony głównej
│   ├── admin/              # Komponenty panelu CMS
│   └── ui/                 # Komponenty UI (shadcn/ui)
├── lib/                     # Biblioteki i utility
│   └── supabase/           # Konfiguracja Supabase
├── scripts/                 # Skrypty SQL do inicjalizacji bazy danych
└── public/                  # Pliki statyczne (logo, obrazki)
```

## Funkcjonalności

### Strona główna
- Sekcja Hero z tytułem i opisem
- O nas - misja i wartości koła
- Projekty badawcze - DWI MRI i VEP
- Podgląd aktualności
- Członkowie koła
- Dołącz do nas
- Kontakt

### System CMS (Panel administracyjny)
- Zarządzanie aktualnościami (dodawanie/edycja/usuwanie postów z obrazkami)
- Edycja treści strony głównej (wszystkie sekcje)
- Zarządzanie członkami koła
- Upload obrazków przez Vercel Blob

### Bezpieczeństwo
- Autentykacja przez Supabase Auth (email + hasło)
- Row Level Security (RLS) w bazie danych
- Zabezpieczony dostęp do panelu administracyjnego

---

## Instrukcja wdrożenia

### Krok 1: Pobranie projektu

1. Pobierz wszystkie pliki projektu jako ZIP
2. Rozpakuj folder na swoim komputerze
3. Otwórz terminal w folderze projektu

### Krok 2: Instalacja zależności

```bash
npm install
# lub
bun install
```

### Krok 3: Konfiguracja Supabase

#### 3.1. Utwórz projekt Supabase

1. Wejdź na [supabase.com](https://supabase.com)
2. Zaloguj się lub utwórz darmowe konto
3. Kliknij "New Project"
4. Wypełnij:
   - **Project name**: knfm-neuron (lub dowolna nazwa)
   - **Database Password**: wybierz silne hasło (zapisz je!)
   - **Region**: Europe (Frankfurt lub najbliższy region)
   - **Pricing Plan**: Free (wystarczający dla małej strony)
5. Kliknij "Create new project" i poczekaj ~2 minuty

#### 3.2. Uruchom skrypty SQL

1. W projekcie Supabase przejdź do zakładki **SQL Editor** (w menu po lewej)
2. Kliknij "+ New query"
3. Skopiuj zawartość pliku `scripts/001_create_news_table.sql` i uruchom (Execute)
4. Skopiuj zawartość pliku `scripts/002_create_auth_and_cms_tables.sql` i uruchom (Execute)

To utworzy wszystkie potrzebne tabele w bazie danych.

#### 3.3. Pobierz klucze API Supabase

1. W projekcie Supabase przejdź do **Settings** → **API**
2. Znajdź i skopiuj:
   - **Project URL** (np. `https://abcdefgh.supabase.co`)
   - **anon public key** (długi klucz zaczynający się od `eyJ...`)
   - **service_role key** (długi klucz - użyj tylko jeśli potrzebny)

### Krok 4: Konfiguracja Vercel

#### 4.1. Utwórz konto Vercel

1. Wejdź na [vercel.com](https://vercel.com)
2. Zaloguj się przez GitHub/GitLab/Bitbucket lub email
3. Kliknij "Add New..." → "Project"

#### 4.2. Import projektu

Masz dwie opcje:

**Opcja A: Przez Git (zalecane)**
1. Wgraj pliki projektu na GitHub/GitLab
2. W Vercel kliknij "Import Git Repository"
3. Wybierz swoje repozytorium
4. Vercel automatycznie wykryje Next.js

**Opcja B: Bezpośredni upload**
1. Zainstaluj Vercel CLI: `npm install -g vercel`
2. W folderze projektu uruchom: `vercel`
3. Postępuj zgodnie z instrukcjami

#### 4.3. Dodaj zmienne środowiskowe w Vercel

W ustawieniach projektu Vercel (Settings → Environment Variables) dodaj:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://twoj-projekt.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=twój_anon_key
SUPABASE_SERVICE_ROLE_KEY=twój_service_role_key

# Vercel Blob (zostanie automatycznie skonfigurowane - patrz Krok 5)
BLOB_READ_WRITE_TOKEN=zostanie_dodane_automatycznie
```

**Ważne:** Zastąp wartości własnymi kluczami z Supabase!

### Krok 5: Konfiguracja Vercel Blob (przechowywanie obrazków)

1. W projekcie na Vercel przejdź do zakładki **Storage**
2. Kliknij **Create Database** → **Blob**
3. Nazwij bazę (np. "knfm-images")
4. Kliknij **Create**
5. Vercel automatycznie doda zmienną `BLOB_READ_WRITE_TOKEN` do projektu

### Krok 6: Deploy

1. Vercel automatycznie zbuduje i wdroży stronę
2. Po zakończeniu otrzymasz URL (np. `https://knfm-neuron.vercel.app`)
3. Strona jest dostępna publicznie!

---

## Pierwsze użycie CMS

### Tworzenie pierwszego konta administratora

1. Wejdź na stronę: `https://twoja-domena.vercel.app/auth/signup`
2. Zarejestruj się podając email i hasło (min. 6 znaków)
3. Sprawdź email - Supabase wyśle link potwierdzający
4. Kliknij link w mailu aby potwierdzić konto
5. Zaloguj się na stronie: `https://twoja-domena.vercel.app/auth/login`
6. Zostaniesz automatycznie przekierowany do panelu CMS

### Panel administracyjny

Po zalogowaniu masz dostęp do trzech zakładek:

1. **Aktualności**
   - Dodawanie nowych postów blogowych
   - Edycja i usuwanie istniejących postów
   - Upload obrazków (cover image)
   - Wybór kategorii i statusu (draft/published)

2. **Strona główna**
   - Edycja wszystkich sekcji strony głównej:
     - Hero (tytuł i podtytuł)
     - O nas (opis koła)
     - Projekty badawcze
     - Dołącz do nas
     - Kontakt

3. **Zespół**
   - Dodawanie członków koła
   - Ustawianie ról (Prezes, Wiceprezes, Członek)
   - Linki do mediów społecznościowych

---

## Dodatkowe konfiguracje

### Własna domena

1. W Vercel przejdź do Settings → Domains
2. Dodaj swoją domenę (np. `neuron.uczelnia.pl`)
3. Zaktualizuj DNS zgodnie z instrukcjami Vercel
4. Vercel automatycznie skonfiguruje SSL/HTTPS

### Email redirect dla rejestracji

Jeśli chcesz, aby po rejestracji użytkownicy byli przekierowywani na określoną stronę:

1. W Supabase przejdź do **Authentication** → **URL Configuration**
2. W **Redirect URLs** dodaj:
   - `https://twoja-domena.vercel.app/auth/login` (dla produkcji)
   - `http://localhost:3000/auth/login` (dla developerki lokalnej)

### Dodawanie kolejnych administratorów

Po pierwszym zalogowaniu możesz:
- Utworzyć więcej kont przez `/auth/signup`
- Każde potwierdzone konto będzie miało dostęp do CMS
- Jeśli chcesz ograniczyć dostęp, możesz:
  1. Stworzyć tabelę "admins" w Supabase
  2. Dodać RLS policy sprawdzającą czy użytkownik jest na liście

---

## Uruchamianie lokalne (development)

```bash
# Zainstaluj zależności
npm install

# Utwórz plik .env.local z wartościami:
NEXT_PUBLIC_SUPABASE_URL=twój_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=twój_klucz
SUPABASE_SERVICE_ROLE_KEY=twój_klucz
BLOB_READ_WRITE_TOKEN=twój_token

# Uruchom serwer deweloperski
npm run dev

# Strona dostępna na http://localhost:3000
```

---

## Troubleshooting

### Problem: Nie mogę się zalogować

- Sprawdź czy uruchomiłeś skrypty SQL w Supabase
- Sprawdź czy zmienne środowiskowe są poprawnie ustawione w Vercel
- Sprawdź email - może być link potwierdzający konto

### Problem: Nie działają obrazki

- Sprawdź czy Vercel Blob jest skonfigurowany
- Sprawdź czy zmienna `BLOB_READ_WRITE_TOKEN` istnieje
- Sprawdź w konsoli przeglądarki błędy (F12 → Console)

### Problem: Zmiany w CMS nie zapisują się

- Otwórz konsolę przeglądarki (F12)
- Sprawdź zakładkę Network i Console czy są błędy
- Sprawdź czy RLS policies w Supabase są prawidłowo skonfigurowane

### Problem: Logo się nie wyświetla

- Sprawdź czy plik `public/logo.png` istnieje
- Po deployment na Vercel logo powinno działać automatycznie

---

## Wsparcie techniczne

W przypadku problemów technicznych:

1. Sprawdź logi w Vercel: Settings → Deployments → kliknij deployment → View Function Logs
2. Sprawdź logi w Supabase: Dashboard → Logs
3. Sprawdź dokumentację:
   - [Next.js Docs](https://nextjs.org/docs)
   - [Supabase Docs](https://supabase.com/docs)
   - [Vercel Docs](https://vercel.com/docs)

---

## Licencja i autorstwo

Strona stworzona dla Koła Naukowego Fizyki Medycznej "neuron" - Uniwersytet w Białymstoku.

**Stack technologiczny:**
- Next.js 16 (React framework)
- Supabase (PostgreSQL + Auth)
- Vercel Blob (File storage)
- Tailwind CSS 4 (Styling)
- shadcn/ui (UI components)

**Kontakt z zespołem:**
- Facebook: [https://www.facebook.com/knf.uwb](https://www.facebook.com/knf.uwb)

---

## Changelog

### Wersja 1.0.0 (2026-01)
- Strona główna z sekcjami: Hero, O nas, Projekty, Aktualności, Członkowie, Kontakt
- System CMS z autentykacją
- Zarządzanie aktualnościami z obrazkami
- Edycja treści strony głównej
- Zarządzanie członkami koła
- Responsywny design
- Integracja z Supabase i Vercel Blob

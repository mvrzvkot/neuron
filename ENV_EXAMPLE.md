# Przykładowa konfiguracja zmiennych środowiskowych

## Plik .env.local (dla lokalnego developmentu)

Utwórz plik `.env.local` w głównym folderze projektu i wklej:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://twojprojekt.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Vercel Blob (File Storage)
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...

# Development redirect (opcjonalnie)
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/login
```

## Zmienne w Vercel (dla produkcji)

W Vercel Dashboard → Settings → Environment Variables dodaj:

### Supabase

| Nazwa zmiennej | Wartość | Opis |
|----------------|---------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://twojprojekt.supabase.co` | URL projektu Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` | Publiczny klucz API (anon key) |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` | Prywatny klucz (service role) |

### Vercel Blob

| Nazwa zmiennej | Wartość | Opis |
|----------------|---------|------|
| `BLOB_READ_WRITE_TOKEN` | `vercel_blob_rw_...` | Automatycznie dodane przez Vercel |

---

## Jak znaleźć klucze Supabase?

1. Wejdź na [supabase.com](https://supabase.com)
2. Wybierz swój projekt
3. Przejdź do **Settings** → **API** (w menu po lewej)
4. Znajdziesz tam:
   - **Project URL** → skopiuj do `NEXT_PUBLIC_SUPABASE_URL`
   - **Project API keys** → **anon public** → skopiuj do `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Project API keys** → **service_role** → skopiuj do `SUPABASE_SERVICE_ROLE_KEY`

---

## Jak dodać zmienne w Vercel?

1. Wejdź na [vercel.com](https://vercel.com)
2. Wybierz swój projekt
3. Przejdź do **Settings** → **Environment Variables**
4. Dla każdej zmiennej:
   - Kliknij **Add New**
   - Wpisz **Name** (nazwę zmiennej)
   - Wpisz **Value** (wartość)
   - Wybierz **All Environments** (Production, Preview, Development)
   - Kliknij **Save**
5. Po dodaniu wszystkich zmiennych kliknij **Redeploy** aby zastosować zmiany

---

## Bezpieczeństwo

⚠️ **WAŻNE:**

- **NIE** commituj pliku `.env.local` do Git!
- **NIE** udostępniaj kluczy `SUPABASE_SERVICE_ROLE_KEY` publicznie
- **NIE** wrzucaj kluczy do kodu źródłowego
- Klucze `NEXT_PUBLIC_*` są publiczne i mogą być widoczne w przeglądarce (to normalne)
- Klucz `service_role` daje pełny dostęp do bazy - przechowuj bezpiecznie!

---

## Weryfikacja

Aby sprawdzić czy zmienne są prawidłowo ustawione:

### Lokalnie:
```bash
npm run dev
```
Jeśli strona działa bez błędów - zmienne są OK!

### Na Vercel:
1. Otwórz stronę w przeglądarce
2. Naciśnij F12 (Developer Tools)
3. Przejdź do zakładki **Console**
4. Jeśli widzisz błędy typu "Supabase client error" - sprawdź zmienne
5. Jeśli nie ma błędów - wszystko działa poprawnie!

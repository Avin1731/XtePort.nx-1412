# State & Storage Architecture — Internationalization (EN/ID)

Fitur i18n **tidak mengubah skema PostgreSQL** (tanpa migrasi Drizzle). Preferensi bahasa disimpan di sisi klien/browser melalui cookie HTTP-readable agar Server Components dan Client Components Next.js 16 dapat membacanya secara sinkron.

```
[Browser Cookie: a1412-locale="en" | "id"]
        │
        ├──► Server Components (getServerLocale() via next/headers cookies())
        │         └──► Render HTML awal sesuai locale (default "en")
        │
        └──► RootLayout (<html lang={locale}>)
                  └──► <LanguageProvider initialLocale={locale}>
                            ├──► <LanguageToggle /> (set cookie + context + router.refresh())
                            └──► Client Components (useLanguage() -> locale, t)
```

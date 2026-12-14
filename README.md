# Jadoo — Travel Agency Website

Figma "Travel Website Landing Page" dizaynı əsasında hazırlanmış tam funksional səyahət saytı.
Landing səhifə 1440px-də Figma ilə piksel-piksel müqayisə edilib: piksellərin ~98%-i üst-üstə düşür.

## Texnologiyalar

| Hissə | Seçim | Səbəb |
| --- | --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 | Server rendering, SEO, sürətli build |
| Backend | Next.js Server Actions + server komponentlər | Ayrıca API serveri lazım deyil, bütün yoxlamalar serverdə |
| Verilənlər bazası | SQLite / libSQL + Drizzle ORM | Lokal işləmək üçün heç nə quraşdırmaq lazım deyil. Production üçün eyni kodla Turso (libSQL) bazasına keçmək olar |
| Auth | Öz session sistemi: bcrypt hash, httpOnly cookie, bazada SHA-256 ilə saxlanan token | Sadə və təhlükəsiz, xarici xidmət tələb etmir |
| Formlar | React Hook Form + Zod | Eyni Zod sxemləri həm brauzerdə, həm serverdə istifadə olunur |
| Testlər | Playwright | Əsas istifadəçi ssenariləri, admin paneli və mobil görünüş |

## Quraşdırma

Tələb olunur: **Node.js 20.12 və ya daha yeni** (tövsiyə: Node 22/24).

```bash
npm install
cp .env.example .env          # Windows: copy .env.example .env
```

Sonra:

```bash
npm run dev                   # http://localhost:3000
```

`npm run dev` hər dəfə işə düşəndə bazanı avtomatik hazırlayır: yeni cədvəlləri yaradır və boş bazaya nümunə məlumatları əlavə edir. Əvvəlki versiyadan qalan baza da avtomatik yenilənir.

Saytı adi istifadəçi kimi işlətmək üçün **Sign up** ilə qeydiyyatdan keçin. Qeydiyyatdan sonra birbaşa profil səhifəniz açılır. Sağ yuxarıdakı avatar menyusundan profilə, bronlara, sevimlilərə keçə və çıxış edə bilərsiniz.

Admin hesabı istəyə bağlıdır. Lazım olsa, `.env`-də `ADMIN_PASSWORD` sahəsinə ən azı 8 simvollu şifrə yazın və `npm run dev`-i yenidən işə salın. Sonra `ADMIN_EMAIL` / `ADMIN_PASSWORD` ilə daxil olub `/admin` səhifəsinə keçin.

## Məlumatlar harada saxlanılır?

Bütün məlumatlar layihə qovluğundakı **`data/jadoo.db`** faylında saxlanılır. Bu, bir SQLite verilənlər bazasıdır. Cədvəllər:

| Cədvəl | Nə saxlanılır |
| --- | --- |
| `users` | Ad, email, telefon, profil şəkli, rol. Şifrə açıq mətn kimi saxlanmır: yalnız bcrypt hash saxlanılır, onu geri şifrəyə çevirmək mümkün deyil |
| `sessions` | Girişlər. Brauzerdəki cookie-dəki tokenin yalnız SHA-256 hash-i saxlanılır |
| `bookings` | Bronlar |
| `favorites` | Sevimli destinasiyalar |
| `destinations`, `packages`, `categories`, `reviews` | Sayt məzmunu |
| `subscribers` | Newsletter abunəçiləri |
| `login_attempts` | Uğursuz giriş cəhdləri (15 dəqiqədə 8 səhv cəhddən sonra müvəqqəti blok) |

Bazaya baxmaq üçün `npm run db:studio` əmrini işə salıb brauzerdə açılan Drizzle Studio-dan istifadə edin. Bazanı tam sıfırlamaq üçün serveri dayandırın və `data` qovluğunu silin: növbəti `npm run dev` hər şeyi yenidən yaradacaq.

Şifrəsini unudan istifadəçi üçün admin **Admin → Users** səhifəsində açar ikonuna basıb müvəqqəti şifrə yarada bilər. İstifadəçi həmin şifrə ilə daxil olub profil səhifəsində öz şifrəsini dəyişir.

### Faydalı əmrlər

| Əmr | Nə edir |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build və server |
| `npm run lint` / `npm run typecheck` | ESLint və TypeScript yoxlaması |
| `npm run db:setup` | Migrasiyalar + boş bazaya nümunə məlumat (`npm run dev` bunu avtomatik edir) |
| `npm run db:reset` | Nümunə məlumatları silib yenidən yaradır (bronlar da silinir) |
| `npm run db:generate` | `src/db/schema.ts` dəyişəndən sonra yeni migrasiya yaradır |
| `npm run db:studio` | Drizzle Studio ilə bazaya baxış |
| `npm run test:e2e` | Playwright testləri (əvvəlcə bir dəfə `npx playwright install chromium`; admin testləri üçün `.env`-də `ADMIN_PASSWORD` olmalıdır) |

## Funksionallıq

- **Landing səhifə** — Figma-dakı bütün bölmələr. "Top Destinations" və rəylər bazadan gəlir, xidmət kartları və loqolarda hover effektləri var, rəy karuseli işləyir, newsletter abunəliyi bazaya yazılır.
- **Naviqasiya** — aktiv link göstəricisi, mobil menyu, smooth scroll. "Hotels" və "Flights" müvafiq səyahət növünə görə filtrlənmiş axtarışı açır.
- **Axtarış** (`/destinations`) — destinasiya, səyahət növü, tarix (seçilən tarixdən sonrakı 30 gün) və səyahətçi sayı üzrə. Validasiya həm brauzerdə, həm serverdə aparılır, nəticələr real yer sayına görə süzülür.
- **Destinasiya səhifəsi** — təsvir, reytinq, mövsüm, paketlər, rəylər və oxşar destinasiyalar.
- **Paket səhifəsi** — qiymət, daxil olanlar, hər çıxış tarixi üçün qalan yer sayı və bron formu.
- **Bron sistemi** — bron serverdə tranzaksiya daxilində yaradılır, bu da eyni çıxışa artıq yer satılmasının qarşısını alır. Statuslar: `pending`, `confirmed`, `cancelled`, `completed`. İstifadəçi bron tarixçəsinə baxa və bronu ləğv edə bilər.
- **Sevimlilər** — daxil olmuş istifadəçi üçün bazada saxlanılır.
- **Hesab** — qeydiyyat, login, logout. Header-də avatar və hesab menyusu var. Profil səhifəsində profil şəkli yükləmək, ad və telefonu dəyişmək, növbəti səfərə baxmaq və şifrəni dəyişmək olur (şifrə dəyişəndə digər cihazlardakı sessiyalar bağlanır). Şifrə sahələrindəki göz ikonu yazılan şifrəni göstərir. Formlar JavaScript yüklənməmiş olsa belə işləyir.
- **Admin paneli** (`/admin`) — statistika; bronların statusunun dəyişdirilməsi; destinasiya və paketlər üçün yaratma, redaktə və silmə; istifadəçi rollarının idarəsi. Bütün admin səhifələri və əməliyyatları serverdə yoxlanılır.
- **SEO** — hər səhifə üçün metadata, Open Graph, `sitemap.xml`, `robots.txt`, semantik HTML.

## Ödəniş haqqında

Saytda onlayn ödəniş **yoxdur** və belə görünmür də. Bron `pending` statusu ilə yaranır, admin onu təsdiqləyir və ödənişi müştəri ilə birbaşa razılaşdırır. Bu, saytda açıq şəkildə yazılıb. Ödəniş sistemi (məs. Stripe) əlavə etmək üçün `src/app/actions/bookings.ts`-də bron yarandıqdan sonra checkout sessiyası yaratmaq kifayətdir.

## Dizayndan fərqlər

- Figma-dakı placeholder mətnlər ("Lorem ipsum", "Built Wicket longer admire…") real məzmunla əvəz olunub. Mətnlər eyni uzunluqda seçilib ki, layout dəyişməsin.
- Dizayndakı yazı səhvləri düzəldilib: "Desitnations" → "Destinations", "Rome, Italty" → "Rome, Italy", "Affilates" → "Affiliates", "Airlinefees" → "Airline fees".
- Qiymət formatı ardıcıl edilib: "$5,42k" → "$5.42k".
- Dil menyusunda yalnız English göstərilir, çünki sayt hələ başqa dillərə tərcümə olunmayıb.

## Layihənin quruluşu

```
src/
  app/
    page.tsx              Landing səhifə
    (site)/               Header və footer olan səhifələr
    admin/                Admin paneli (ayrı layout)
    actions/              Server Actions: auth, bookings, favorites, subscribe, admin
  components/
    landing/              Figma bölmələri
    site/                 Header, footer, menyular
    search/ booking/ auth/ admin/ ui/
  db/                     Drizzle sxemi, bağlantı, nümunə məlumatlar
  lib/                    auth, data access layer, validasiya (Zod), formatlama
drizzle/                  SQL migrasiyaları
scripts/db-setup.ts       Migrasiya + seed
tests/                    Playwright testləri
public/images/            Figma-dan götürülmüş orijinal şəkillər və ikonlar
```

## Production

1. Turso (və ya başqa libSQL) bazası yaradın və `.env`-də `DATABASE_URL=libsql://...` və `DATABASE_AUTH_TOKEN` dəyərlərini təyin edin.
2. `NEXT_PUBLIC_SITE_URL` dəyərinə saytın əsl ünvanını yazın.
3. `npm run db:setup && npm run build && npm start` əmrlərini işə salın, ya da layihəni Vercel-ə yükləyin (env dəyişənlərini orada da təyin edin).

> Qeyd: lokal SQLite faylı Vercel kimi serverless platformalarda davamlı saxlanılmır. Orada libSQL/Turso istifadə edin.

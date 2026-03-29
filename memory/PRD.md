# Báza-Bau Kft. - Prémium Landing Page

## Eredeti Feladat
Magas konverziójú, prémium minőségű landing oldal egy generálkivitelező cég (Báza-Bau Kft.) számára, ajánlatkérés generálása céljából.

## Felhasználói igények
- **Cég:** Báza-Bau Kft.
- **Szolgáltatási terület:** Egész Magyarország
- **Szolgáltatások:** Teljes körű generálkivitelezés (új építés, felújítás, tetőfelújítás, bővítés, belsőépítészet, energiahatékony megoldások)
- **Célcsoport:** Családi ház építők, befektetők, lakásfelújítók - mindenki
- **Árpozíció:** Prémium minőség kedvező áron
- **Stílus:** Környezetbarát, modern, okos funkciók

## Implementált funkciók (2025. december)

### Design
- ✅ Prémium sötét téma (#0A0A0A háttér)
- ✅ Arany/amber (#D97706) színsémával
- ✅ Outfit + Manrope betűtípusok
- ✅ Framer Motion animációk
- ✅ Phosphor Icons ikonkészlet
- ✅ Glassmorphism header
- ✅ Parallax hero háttér

### Szekciók
- ✅ Header (sticky, smart hide on scroll)
- ✅ Hero (lebegő "legutóbbi projekt" kártya)
- ✅ Statisztikák (animált számlálók: 150+ projekt, 5 év garancia, 100% saját csapat, 12+ év tapasztalat)
- ✅ Probléma/Megoldás szekció (piros vs arany kontraszttal)
- ✅ Szolgáltatások (6 kártya, hover effekttel)
- ✅ USP szekció (6 érv, grid elrendezéssel)
- ✅ Referenciák/Portfólió (szűrhető galéria)
- ✅ Folyamat (5 lépéses timeline)
- ✅ Vélemények (3 testimonial kártya)
- ✅ Ajánlatkérő űrlap (okos árkalkulátorral)
- ✅ CTA szekció
- ✅ Footer (BÁZA-BAU vízjellel)

### Okos funkciók
- ✅ Árkalkulátor: szolgáltatás + méret alapján becsült költség
- ✅ Animált scroll reveal
- ✅ Parallax háttérkép
- ✅ Smart header (eltűnik görgetésnél)

### Backend API-k
- ✅ POST /api/quote-request - Ajánlatkérés mentése MongoDB-be
- ✅ GET /api/quote-requests - Ajánlatkérések listázása
- ✅ POST /api/contact - Kapcsolati üzenet mentése
- ✅ GET /api/services - Szolgáltatások listázása
- ✅ GET /api/references - Referenciák listázása

## Teszt eredmények
- Backend: 100% (7/7 teszt sikeres)
- Frontend: 85% (kisebb viewport pozícionálási problémák mobilmenüben)

## Prioritásos backlog

### P0 (Kritikus - most)
- ✅ Minden alapfunkció implementálva

### P1 (Fontos - következő iteráció)
- [ ] Elérhetőségek hozzáadása (telefon, email)
- [ ] Valós referencia képek és szövegek
- [ ] Google Analytics integráció
- [ ] Cookie consent

### P2 (Jó lenne - későbbi fázis)
- [ ] Admin felület ajánlatkérések kezeléséhez
- [ ] Email értesítés új ajánlatkérésről
- [ ] WhatsApp integráció
- [ ] Online időpontfoglalás konzultációra
- [ ] Blog szekció SEO-hoz

## Technológiai stack
- **Frontend:** React 19, Tailwind CSS, Shadcn/UI, Framer Motion
- **Backend:** FastAPI, MongoDB
- **Ikonok:** Phosphor Icons
- **Nyelv:** Magyar

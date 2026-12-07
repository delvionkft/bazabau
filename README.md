# Báza-Bau Kft. – weboldal

A bazabaukft.hu landing oldala: React (Create React App + CRACO), Tailwind CSS, Framer Motion.
Eredetileg az Emergent platformon készült, onnan lett leválasztva. Tisztán statikus oldal, nincs saját backendje:
az ajánlatkérések e-mailben érkeznek az EmailJS-en keresztül.

## Helyi futtatás

```bash
yarn install
yarn start        # fejlesztői szerver: http://localhost:3000
yarn build        # éles build a ./build mappába
```

Node 22 kell hozzá (a Vercel is ezt használja, lásd `package.json` → `engines`).

## Publikálás Vercelre

1. [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → `delvionkft/bazabau`.
2. A beállításokat a `vercel.json` már tartalmazza (Create React App, `yarn build`, kimenet: `build`).
   Semmit nem kell átírni, környezeti változó sem kell.
3. **Deploy.** Utána: Project → Settings → Domains → `bazabaukft.hu` és `www.bazabaukft.hu` hozzáadása,
   majd a domain-szolgáltatónál a Vercel által megadott DNS rekordok beállítása.
   Az elsődleges cím a **`www.bazabaukft.hu`** (a www nélküli erre irányít át); a canonical, az OG-kép,
   a sitemap és a robots.txt is erre mutat. Ha ezt valaha megfordítjátok, ezeket is át kell írni.
4. Project → Settings → Environments → Production → Branch Tracking: **`main`**.
4. **EmailJS** (emailjs.com → Account → Security): ha be van kapcsolva a domain-korlátozás, vedd fel az új
   domaint (és a `*.vercel.app` címet a teszteléshez), különben az űrlap nem tud küldeni.
   Ugyanitt érdemes bekapcsolni a rate limitet a spam ellen.

Minden `main`-re pusholt commit automatikusan élesedik, a többi branch preview URL-t kap.

### Mit csinál a `vercel.json`

- minden útvonal (`/adatvedelem`, `/cookie-szabalyzat`, …) az `index.html`-re megy (SPA),
- a `/static` fájlok 1 évig, a `/img` képek 1 hétig cache-elhetők,
- alap biztonsági fejlécek (nosniff, frame-védelem, referrer policy).

## Beállítások (opcionális)

Az alapértékek a `src/config.js`-ben vannak, és ezek az éles értékek. Felülírni a Vercel
Environment Variables-ben lehet (`.env.example` mutatja a neveket). Egyik sem titkos, mind látszik a böngészőben.

| Változó | Mire való |
| --- | --- |
| `REACT_APP_EMAILJS_SERVICE_ID` / `_TEMPLATE_ID` / `_PUBLIC_KEY` | az ajánlatkérő e-mail küldése |
| `REACT_APP_META_PIXEL_ID` | Meta Pixel; üresen hagyva a pixel és a süti-banner is kikapcsol |

A cégadatok (telefon, e-mail, székhely, adószám, cégjegyzékszám) a `src/config.js` → `COMPANY` alatt vannak.

## Ajánlatkérő űrlap

6 lépéses igényfelmérés → `emailjs.send(...)` → e-mail a Báza-Bau postafiókjába.
Ha az EmailJS hibát ad, a látogató hibaüzenetet kap a telefonszámmal (a korábbi verzió ezt elnyelte).
Sikeres küldésnél, ha a látogató elfogadta a sütiket, Meta `Lead` esemény is megy a hirdetések méréséhez.

Az EmailJS ingyenes csomagja havi 200 e-mailt enged. Ha a kampányok ennél több leadet hoznak, csomagot kell váltani.

## Előnézet (Claude artifact)

```bash
yarn build:artifact   # → ./build-artifact
```

Relatív útvonalakkal, memóriában futó routerrel, Meta Pixel nélkül készül, és az űrlap demó módban van:
nem küld el semmit, ezt ki is írja.

## Mappaszerkezet

```
public/            index.html (SEO, OG, JSON-LD), robots.txt, sitemap.xml, og-image.jpg, img/ (minden kép)
src/App.js         a teljes landing oldal
src/config.js      cégadatok, EmailJS, Meta Pixel, demó mód
src/CookieConsent.js  süti-banner + Meta Pixel betöltése csak hozzájárulás után
src/PrivacyPolicy.js, src/CookiePolicy.js   jogi oldalak
scripts/build-artifact.js  előnézeti build
vercel.json        Vercel konfiguráció
```

Az Emergent-féle FastAPI + MongoDB backend és a tesztfájlok törölve lettek, a git történetben megmaradtak.

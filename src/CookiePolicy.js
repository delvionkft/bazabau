import React from "react";
import { ArrowLeft, SlidersHorizontal } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import usePageMeta from "@/usePageMeta";
import { openCookieSettings, cookieBannerEnabled } from "@/CookieConsent";
import { COMPANY } from "@/config";

// Keep this page in sync with what the site really stores: src/CookieConsent.js (consent choice,
// Meta Pixel). If a new tracking tool is added, it has to be listed here before it goes live.

const CookiePolicy = () => {
  usePageMeta("Cookie szabályzat – Báza-Bau Kft.");
  return (
    <div className="min-h-screen bg-[#F8FDFF]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0C3547] to-[#155E75] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-cyan-300 hover:text-white transition-colors mb-8 text-sm" data-testid="cookie-back-link">
            <ArrowLeft size={18} />
            Vissza a főoldalra
          </Link>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Cookie (Süti) Szabályzat
          </h1>
          <p className="text-cyan-200 mt-4 text-sm md:text-base">Hatályos: 2026. december 7-től</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="prose-policy">
          <p>
            Ez a szabályzat a www.bazabaukft.hu weboldalon (üzemeltető: {COMPANY.legalName}, a továbbiakban: Báza-Bau) használt
            sütikről és böngészőben tárolt adatokról szól. Röviden: <strong>hirdetésmérő sütit csak az Ön kifejezett
            hozzájárulásával használunk</strong>, és ezt a döntését bármikor megváltoztathatja.
          </p>

          {cookieBannerEnabled && (
            <div className="policy-footer-note" style={{ marginTop: 0 }}>
              <p>Itt módosíthatja a korábban megadott süti-beállításait:</p>
              <button
                type="button"
                onClick={openCookieSettings}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-700"
                data-testid="cookie-policy-settings"
              >
                <SlidersHorizontal size={18} /> Süti beállítások módosítása
              </button>
            </div>
          )}

          <h2>1. Mik azok a sütik?</h2>
          <p>
            A sütik (cookie-k) kisméretű adatfájlok, amelyeket a weboldal a böngészőjében helyez el, és amelyeket a böngésző a
            következő látogatáskor visszaküld. Hasonló célra szolgál a böngésző helyi tárolója (localStorage) is. Ebben a
            szabályzatban mindkettőt „süti” néven említjük.
          </p>

          <h2>2. Milyen sütiket használ ez a weboldal?</h2>
          <p>
            A weboldal két kategóriába sorolható sütit használ. Az elsőhöz nem kell hozzájárulás, mert nélküle nem tudnánk
            megjegyezni az Ön döntését; a másodikat csak akkor töltjük be, ha a süti-sávon az <strong>„Elfogadom”</strong> gombra
            kattint.
          </p>

          <h3>2.1. Működéshez szükséges</h3>
          <div className="policy-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Név</th>
                  <th>Mire való</th>
                  <th>Meddig marad meg</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>bb_cookie_consent_v1 <em>(localStorage)</em></td>
                  <td>Megjegyzi, hogy elfogadta-e a hirdetésmérő sütiket, hogy ne kérdezzük meg minden oldalbetöltéskor.</td>
                  <td>Amíg Ön nem törli a böngészőjéből</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Jogalap: az elektronikus hírközlésről szóló 2003. évi C. törvény 155. § (4) bekezdése, amely szerint a szolgáltatás
            nyújtásához feltétlenül szükséges tároláshoz nem kell hozzájárulás. Ez a bejegyzés nem tartalmaz személyes adatot,
            és nem kerül el a böngészőjéből.
          </p>

          <h3>2.2. Hirdetések mérése (csak hozzájárulással)</h3>
          <div className="policy-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Név</th>
                  <th>Szolgáltató</th>
                  <th>Mire való</th>
                  <th>Lejárat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>_fbp</td>
                  <td>Meta (Meta Pixel)</td>
                  <td>Felismeri a böngészőt, hogy mérni lehessen, mely Facebook- és Instagram-hirdetéseink hoztak érdeklődőt.</td>
                  <td>90 nap</td>
                </tr>
                <tr>
                  <td>_fbc</td>
                  <td>Meta (Meta Pixel)</td>
                  <td>Csak akkor jön létre, ha egy Meta-hirdetésre kattintva érkezett: megjegyzi, melyik hirdetésből.</td>
                  <td>90 nap</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            A Meta Pixel két eseményt jelez a Meta felé: ha megnyitja az oldalt, és ha sikeresen elküldi az ajánlatkérő
            űrlapot. Ehhez a Meta a böngészője technikai adatait (pl. IP-cím, böngésző típusa, a megnyitott oldal címe) is
            megkapja. Az űrlapon megadott adatait (név, telefonszám, e-mail, cím) <strong>nem</strong> adjuk át a Metának.
            Ha Ön be van jelentkezve a Facebookra vagy az Instagramra, a Meta a saját sütijei alapján az Ön fiókjához is
            kapcsolhatja ezeket az eseményeket.
          </p>
          <p>
            Jogalap: az Ön hozzájárulása (GDPR 6. cikk (1) a) pont, Eht. 155. § (4)). Az adatok gyűjtése és a Meta felé történő
            továbbítása tekintetében a Báza-Bau és a Meta Platforms Ireland Ltd. közös adatkezelőnek minősül; a további
            adatkezelésért a Meta felel. A Meta az adatokat az Amerikai Egyesült Államokba is továbbíthatja, az EU–USA
            adatvédelmi keretrendszer (Data Privacy Framework) alapján. Részletek:{" "}
            <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta adatvédelmi szabályzat</a>.
          </p>

          <h3>2.3. Amit nem használunk</h3>
          <p>
            Nem használunk Google Analyticset vagy más látogatottság-mérőt, és nem futtatunk más hirdetési rendszert
            (pl. Google Ads, TikTok) sem. A betűtípusokat és a képeket a saját szerverünkről töltjük be, így emiatt sem jut el az
            IP-címe külső szolgáltatóhoz.
          </p>

          <h2>3. Hozzájárulás megadása és visszavonása</h2>
          <p>
            Első látogatáskor a képernyő alján megjelenő sávon dönthet: <strong>„Elfogadom”</strong> vagy{" "}
            <strong>„Csak a szükségesek”</strong>. Amíg nem dönt, hirdetésmérő süti nem töltődik be.
          </p>
          <p>
            A döntését bármikor megváltoztathatja az oldal alján (láblécben) található <strong>„Süti beállítások”</strong>{" "}
            gombbal{cookieBannerEnabled ? ", vagy a fenti gombbal" : ""}. Ha a „Csak a szükségesek” lehetőséget választja,
            kikapcsoljuk a Meta Pixelt és töröljük a _fbp és _fbc sütiket. A visszavonás nem érinti a korábban, a
            hozzájárulás alapján végzett adatkezelés jogszerűségét.
          </p>

          <h2>4. Sütik kezelése a böngészőben</h2>
          <p>
            A sütiket a böngésző beállításaiban is megtekintheti, törölheti vagy letilthatja. Ha minden sütit letilt, az oldal
            működni fog, de minden látogatáskor újra megkérdezzük a süti-beállításairól.
          </p>
          <div className="policy-links-grid">
            <div className="policy-link-item">
              <strong>Google Chrome</strong>
              <a href="https://support.google.com/chrome/answer/95647?hl=hu" target="_blank" rel="noopener noreferrer">Beállítások</a>
            </div>
            <div className="policy-link-item">
              <strong>Mozilla Firefox</strong>
              <a href="https://support.mozilla.org/hu/kb/sutik-engedelyezese-es-tiltasa" target="_blank" rel="noopener noreferrer">Beállítások</a>
            </div>
            <div className="policy-link-item">
              <strong>Microsoft Edge</strong>
              <a href="https://support.microsoft.com/hu-hu/microsoft-edge/view-cookies-in-microsoft-edge-a7d95376-f2cd-8e4a-25dc-1de753474879" target="_blank" rel="noopener noreferrer">Beállítások</a>
            </div>
            <div className="policy-link-item">
              <strong>Safari (Mac, iPhone)</strong>
              <a href="https://support.apple.com/hu-hu/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Beállítások</a>
            </div>
          </div>

          <h2>5. További információ</h2>
          <p>
            A személyes adatok kezeléséről, az Ön jogairól és a panasztétel lehetőségéről az{" "}
            <Link to="/adatvedelem">Adatvédelmi tájékoztatóban</Link> olvashat. Kérdés esetén írjon nekünk:{" "}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
          </p>

          <div className="policy-footer-note">
            <p>
              A szabályzat az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR), a 2002/58/EK irányelv, az
              elektronikus hírközlésről szóló 2003. évi C. törvény és az információs önrendelkezési jogról szóló 2011. évi
              CXII. törvény alapján készült. Ha új mérőeszközt vezetünk be, előbb ezt a szabályzatot frissítjük.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;

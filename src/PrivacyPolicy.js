import React from "react";
import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import usePageMeta from "@/usePageMeta";
import { COMPANY } from "@/config";

const PrivacyPolicy = () => {
  usePageMeta("Adatvédelmi tájékoztató – Báza-Bau Kft.");
  return (
    <div className="min-h-screen bg-[#F8FDFF]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0C3547] to-[#155E75] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-cyan-300 hover:text-white transition-colors mb-8 text-sm" data-testid="privacy-back-link">
            <ArrowLeft size={18} />
            Vissza a főoldalra
          </Link>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Adatvédelmi Tájékoztató
          </h1>
          <p className="text-cyan-200 mt-4 text-sm md:text-base">Hatályos: 2026. december 7-től visszavonásig vagy módosításig</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="prose-policy">

          {/* TOC */}
          <div className="policy-toc">
            <h3>Tartalom</h3>
            <ol>
              <li><a href="#s1">Adatkezelő adatai</a></li>
              <li><a href="#s2">Adatvédelmi nyilatkozat</a></li>
              <li><a href="#s3">Fogalmak</a></li>
              <li><a href="#s4">Az adatkezelés alapvető elvei</a></li>
              <li><a href="#s5">Kezelt adatok</a></li>
              <li><a href="#s6">Az adatok biztonsága</a></li>
              <li><a href="#s7">Adatfeldolgozók, adattovábbítás</a></li>
              <li><a href="#s8">Érintettek jogai</a></li>
            </ol>
          </div>

          {/* 1 */}
          <h2 id="s1">1. Adatkezelő adatai</h2>
          <div className="policy-info-card">
            <div className="policy-info-row"><span>Megnevezés:</span><strong>BÁZA-BAU Kft.</strong></div>
            <div className="policy-info-row"><span>Székhely:</span><strong>8200 Veszprém, Tizenháromváros tér 1155 hrsz.</strong></div>
            <div className="policy-info-row"><span>Adószám:</span><strong>29029367-2-19</strong></div>
            <div className="policy-info-row"><span>Cégjegyzékszám:</span><strong>19 09 525415</strong></div>
            <div className="policy-info-row"><span>Telefon:</span><strong>+36 70 260 2689</strong></div>
            <div className="policy-info-row"><span>Email:</span><strong>baza.bau.kft@gmail.com</strong></div>
          </div>

          {/* 2 */}
          <h2 id="s2">2. Adatvédelmi nyilatkozat</h2>
          <p>
            Ez az Adatvédelmi tájékoztató és nyilatkozat (a továbbiakban: Tájékoztató) a BÁZA-BAU Kft. (továbbiakban: Adatkezelő) tevékenységére vonatkozóan tartalmazza az adatvédelemmel kapcsolatos információkat. Szolgáltatásunk igénybevétele során Ön megadja személyes adatait. Ezeket az adatokat a legnagyobb körültekintéssel, a jogszabályok előírásainak megfelelően kezeljük, és minden esetben igyekszünk az Ön adatkezeléssel kapcsolatos igényeinek és elvárásainak megfelelni. Az adatok kezelése során mindig különös gondossággal járunk el, és az adatokat védjük az illetéktelen hozzáféréstől.
          </p>

          <p>Az adatkezelési tevékenységünket meghatározó jogszabályok:</p>
          <ul>
            <li>Az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR)</li>
            <li>Az információs önrendelkezési jogról szóló 2011. évi CXII. törvény (Infotv.)</li>
            <li>Magyarország Alaptörvénye</li>
            <li>A Polgári törvénykönyvről szóló 2013. évi V. törvény (Ptk.)</li>
            <li>2003. évi C. törvény az elektronikus hírközlésről (Eht.)</li>
            <li>2001. évi CVIII. törvény (Eker tv.)</li>
            <li>2017. évi CL. törvény (Art.)</li>
            <li>2000. évi C. törvény (Sztv. tv.)</li>
            <li>1997. évi CLV. törvény (Fogyv tv.)</li>
            <li>2008. évi XLVIII. törvény (Grtv.)</li>
          </ul>

          {/* 3 */}
          <h2 id="s3">3. Fogalmak</h2>
          <div className="policy-definitions">
            <div className="policy-def">
              <strong>GDPR:</strong> Az Európai Parlament és a Tanács (EU) 2016/679 Rendelete a természetes személyeknek a személyes adatok kezelése tekintetében történő védelméről.
            </div>
            <div className="policy-def">
              <strong>Személyes adat:</strong> az érintettre vonatkozó bármely információ, például név, szám, helymeghatározó adat, online azonosító vagy a természetes személy azonosságára vonatkozó adat.
            </div>
            <div className="policy-def">
              <strong>Adatkezelés:</strong> a személyes adatokon végzett bármely művelet, így különösen gyűjtése, rögzítése, rendszerezése, tárolása, megváltoztatása, felhasználása, továbbítása, törlése és megsemmisítése.
            </div>
            <div className="policy-def">
              <strong>Adatkezelő:</strong> az a személy vagy szervezet, aki a személyes adatok kezelésének célját és eszközeit meghatározza.
            </div>
            <div className="policy-def">
              <strong>Adatfeldolgozó:</strong> az a személy vagy szervezet, aki az adatkezelő nevében személyes adatokat kezel.
            </div>
            <div className="policy-def">
              <strong>Érintett:</strong> bármely azonosított vagy azonosítható természetes személy.
            </div>
            <div className="policy-def">
              <strong>Adatvédelmi incidens:</strong> a biztonság olyan sérülése, amely a személyes adatok véletlen vagy jogellenes megsemmisítését, elvesztését, megváltoztatását, jogosulatlan közlését vagy hozzáférést eredményezi.
            </div>
            <div className="policy-def">
              <strong>NAIH:</strong> Nemzeti Adatvédelmi és Információszabadság Hatóság, a GDPR szerinti magyar felügyeleti hatóság.
            </div>
          </div>

          {/* 4 */}
          <h2 id="s4">4. Az adatkezelés alapvető elvei</h2>
          <p>A személyes adatok:</p>
          <ul>
            <li>kezelését jogszerűen és tisztességesen, átlátható módon végezzük (<em>„jogszerűség, tisztességes eljárás és átláthatóság"</em>)</li>
            <li>gyűjtése csak meghatározott, egyértelmű és jogszerű célból történhet (<em>„célhoz kötöttség"</em>)</li>
            <li>az adatkezelés céljai szempontjából megfelelőek és relevánsak kell, hogy legyenek (<em>„adattakarékosság"</em>)</li>
            <li>pontosak és naprakészek kell, hogy legyenek (<em>„pontosság"</em>)</li>
            <li>tárolása a szükséges ideig történhet (<em>„korlátozott tárolhatóság"</em>)</li>
            <li>megfelelő biztonság biztosítva van (<em>„integritás és bizalmas jelleg"</em>)</li>
          </ul>

          {/* 5 */}
          <h2 id="s5">5. Kezelt adatok</h2>
          <h3>5.1 Ajánlatkérés a weboldal igényfelmérő űrlapján</h3>
          <p>
            <strong>Érintettek:</strong> akik a weboldalon ajánlatot kérnek.<br />
            <strong>Az adatkezelés célja:</strong> az ajánlatkérés fogadása, a visszahívás, a helyszíni felmérés egyeztetése és
            az árajánlat elkészítése.<br />
            <strong>Jogalap:</strong> az Ön hozzájárulása, amelyet az űrlap elküldése előtt a jelölőnégyzettel ad meg
            (GDPR 6. cikk (1) a) pont). A hozzájárulás megadásának időpontját az ajánlatkéréssel együtt rögzítjük.
          </p>
          <div className="policy-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Adat</th>
                  <th>Kötelező?</th>
                  <th>Mire használjuk</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Név</td><td>Igen</td><td>Megszólítás, azonosítás</td></tr>
                <tr><td>Telefonszám</td><td>Igen</td><td>Visszahívás, egyeztetés</td></tr>
                <tr><td>E-mail cím</td><td>Nem</td><td>Az árajánlat elküldése, ha megadja</td></tr>
                <tr><td>Település</td><td>Igen</td><td>A helyszíni felmérés megszervezése</td></tr>
                <tr><td>Irányítószám, cím</td><td>Nem</td><td>A helyszíni felmérés megszervezése</td></tr>
                <tr><td>A munka adatai (szolgáltatás, ingatlan típusa, méret, tervezett kezdés, leírás)</td><td>Igen</td><td>Az árajánlat előkészítése</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Őrzési idő:</strong> ha nem jön létre szerződés, az adatokat az ajánlatkéréstől számított legfeljebb
            1 évig őrizzük, vagy addig, amíg vissza nem vonja a hozzájárulását (amelyik korábbi). Ha szerződést kötünk, az
            adatokat a szerződés teljesítéséhez (GDPR 6. cikk (1) b) pont), a garanciális és szavatossági igények
            intézéséhez, valamint a számviteli kötelezettségünkhöz (2000. évi C. törvény 169. §, 8 év) szükséges ideig őrizzük.
          </p>
          <p>
            Az adatok megadása önkéntes, a kötelezőként jelölt adatok nélkül azonban az űrlap nem küldhető el. A
            hozzájárulását bármikor, indokolás nélkül visszavonhatja a {COMPANY.email} címre írt e-mailben; ez nem érinti a
            visszavonás előtti adatkezelés jogszerűségét. Az adatokat automatizált döntéshozatalra vagy profilalkotásra nem
            használjuk.
          </p>

          <h3>5.2 Telefonos és e-mailes megkeresés</h3>
          <p>
            Ha telefonon vagy e-mailben keres minket, a megadott nevet, elérhetőséget és az üzenet tartalmát az ajánlatkéréssel
            azonos célra, jogalappal és ideig kezeljük.
          </p>

          <h3>5.3 A weboldal látogatása (technikai naplók)</h3>
          <p>
            A weboldalt kiszolgáló tárhelyszolgáltató (Vercel Inc.) rendszere a biztonságos működés és a hibakeresés érdekében
            automatikusan naplózza a látogatás technikai adatait: IP-cím, időpont, megnyitott oldal, böngésző típusa.
            Jogalap: az Adatkezelő jogos érdeke a weboldal biztonságos üzemeltetéséhez (GDPR 6. cikk (1) f) pont). Ezeket az
            adatokat nem kapcsoljuk össze más adatokkal, és a tárhelyszolgáltató naplózási szabályai szerint rövid idő után
            törlődnek.
          </p>

          <h3>5.4 Sütik és hirdetésmérés</h3>
          <p>
            Hirdetésmérő sütit (Meta Pixel) csak az Ön hozzájárulásával használunk. A részleteket a{" "}
            <Link to="/cookie-szabalyzat">Cookie szabályzat</Link> tartalmazza.
          </p>

          {/* 6 */}
          <h2 id="s6">6. Az adatok biztonsága</h2>
          <p>
            Technikai és szervezési intézkedésekkel gondoskodunk az általunk kezelt személyes adatok biztonságáról. Az adatokat megfelelő intézkedésekkel védjük a jogosulatlan hozzáférés, megváltoztatás, továbbítás, nyilvánosságra hozatal, törlés vagy megsemmisítés ellen.
          </p>
          <ul>
            <li>Az informatikai rendszer tervezése során felmérjük a kockázatokat</li>
            <li>Figyelemmel kísérjük a fenyegetéseket és sérülékenységeket</li>
            <li>Védjük az eszközöket az illetéktelen fizikai hozzáférés és környezeti hatások ellen</li>
            <li>Az üzemeltetésben résztvevő szolgáltatók kiválasztásánál a megbízhatóság az alapvető szempont</li>
          </ul>

          {/* 7 */}
          <h2 id="s7">7. Adatfeldolgozók, adattovábbítás</h2>
          <p>
            Az adatokat nem adjuk el, és hirdetési célra nem adjuk át senkinek. A weboldal és az ajánlatkérések kezeléséhez az
            alábbi szolgáltatókat (adatfeldolgozókat) vesszük igénybe:
          </p>
          <div className="policy-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Szolgáltató</th>
                  <th>Feladata</th>
                  <th>Hol kezeli az adatokat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>EmailJS Pte. Ltd.</td>
                  <td>Az űrlapon megadott adatok továbbítása e-mailben a postafiókunkba</td>
                  <td>Szingapúr; az EmailJS adatfeldolgozási feltételei (DPA) alapján</td>
                </tr>
                <tr>
                  <td>Google Ireland Limited (Gmail)</td>
                  <td>A beérkező ajánlatkérések tárolása e-mail fiókunkban</td>
                  <td>EU, illetve az EU–USA adatvédelmi keretrendszer alapján az USA</td>
                </tr>
                <tr>
                  <td>Vercel Inc.</td>
                  <td>A weboldal tárhelye és kiszolgálása</td>
                  <td>USA, az EU–USA adatvédelmi keretrendszer (Data Privacy Framework) alapján</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ha hozzájárul a hirdetésmérő sütikhez, a Meta Platforms Ireland Ltd. a Cookie szabályzatban leírt adatokat kapja
            meg; erre az adatkezelésre a Meta saját adatvédelmi szabályzata is vonatkozik. Ezen kívül személyes adatot csak
            jogszabály alapján, hatósági vagy bírósági megkeresésre adunk ki.
          </p>

          {/* 8 */}
          <h2 id="s8">8. Az érintettek jogai</h2>

          <h3>8.1 Előzetes tájékoztatáshoz való jog</h3>
          <p>Az érintett jogosult arra, hogy a személyes adatokra vonatkozó adatkezelés megkezdése előtt átláthatóan, érthetően és könnyen hozzáférhetően írásban tájékoztatást kapjon az Adatkezelőtől.</p>

          <h3>8.2 A hozzáférés joga</h3>
          <p>Az érintett jogosult arra, hogy visszajelzést kapjon arról, hogy személyes adatainak kezelése folyamatban van-e, és hozzáférést kapjon az adatkezelés céljairól, az adatok kategóriáiról, a címzettekről, a tárolási időtartamról és a jogairól.</p>

          <h3>8.3 A helyesbítéshez való jog</h3>
          <p>Az érintett jogosult arra, hogy kérésére az Adatkezelő indokolatlan késedelem nélkül helyesbítse a rá vonatkozó pontatlan személyes adatokat.</p>

          <h3>8.4 A törléshez való jog („az elfeledtetéshez való jog")</h3>
          <p>Az érintett jogosult arra, hogy kérésére az Adatkezelő indokolatlan késedelem nélkül törölje a személyes adatokat, ha azokra már nincs szükség, a hozzájárulás visszavonásra került, az érintett tiltakozik, vagy az adatkezelés jogellenes volt.</p>

          <h3>8.5 Az adatkezelés korlátozásához való jog</h3>
          <p>Az érintett jogosult arra, hogy kérésére az Adatkezelő korlátozza az adatkezelést, ha az adatok pontosságát vitatja, az adatkezelés jogellenes, vagy az adatokra jogi igények érvényesítéséhez van szükség.</p>

          <h3>8.6 Értesítéshez való jog</h3>
          <p>Az Adatkezelő köteles a személyes adatok helyesbítéséről, törléséről vagy korlátozásáról valamennyi címzettet tájékoztatni.</p>

          <h3>8.7 Adathordozhatósághoz való jog</h3>
          <p>Az érintett jogosult a rá vonatkozó adatokat tagolt, géppel olvasható formátumban megkapni, és más adatkezelőnek továbbítani.</p>

          <h3>8.8 A tiltakozáshoz való jog</h3>
          <p>Az érintett jogosult a személyes adatai kezelése ellen tiltakozni, különösen közvetlen üzletszerzés esetén.</p>

          <h3>8.9 Automatizált döntéshozatal, profilalkotás</h3>
          <p>Az érintett jogosult arra, hogy ne terjedjen ki rá kizárólag automatizált adatkezelésen alapuló, joghatással járó döntés.</p>

          <h3>8.10 Tájékoztatás adatvédelmi incidensekről</h3>
          <p>Az érintettnek joga van tájékoztatást kapni az őt érintő adatvédelmi incidensekről, amennyiben azok magas kockázattal járnak.</p>

          <h3>8.11 Panasztétel a felügyeleti hatóságnál</h3>
          <p>Az érintett jogosult panaszt tenni a felügyeleti hatóságnál.</p>
          <div className="policy-info-card">
            <div className="policy-info-row"><span>Hatóság:</span><strong>Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)</strong></div>
            <div className="policy-info-row"><span>Postacím:</span><strong>1363 Budapest, Pf. 9.</strong></div>
            <div className="policy-info-row"><span>Székhely:</span><strong>1055 Budapest, Falk Miksa utca 9-11.</strong></div>
            <div className="policy-info-row"><span>Honlap:</span><strong><a href="https://www.naih.hu" target="_blank" rel="noopener noreferrer">www.naih.hu</a></strong></div>
            <div className="policy-info-row"><span>Telefon:</span><strong>06-1-391-1400</strong></div>
            <div className="policy-info-row"><span>E-mail:</span><strong>ugyfelszolgalat@naih.hu</strong></div>
          </div>

          <h3>8.12 Bírósági jogorvoslat</h3>
          <p>Minden érintett jogosult hatékony bírósági jogorvoslatra a felügyeleti hatóság döntésével szemben.</p>

          {/* Kapcsolat */}
          <div className="policy-footer-note">
            <h3>Elérhetőségek a joggyakorlás érdekében</h3>
            <ul>
              <li><strong>E-mailben:</strong> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li><strong>Telefonon:</strong> <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
            </ul>
            <p className="mt-3">A kérelmére indokolatlan késedelem nélkül, legfeljebb egy hónapon belül válaszolunk (GDPR 12. cikk (3) bekezdés).</p>
            <p className="text-sm text-gray-500 mt-3">Telefonon személyes adatokkal kapcsolatos információkat nem áll módunkban kiadni, mivel nem tudjuk azonosítani a hívó felet.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

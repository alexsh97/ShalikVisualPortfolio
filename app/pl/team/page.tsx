import type { Metadata } from 'next';
import { Header, Contact, Footer } from '../shared';

export const metadata: Metadata = {
  title: "Nasz zespół — Shalik Visual",
  description: "Poznaj jedenaście kreatywnych osób tworzących Shalik Visual, niezależny zespół produkcji filmowej i wizualnej.",
};

const profiles = [
  "Reżyseria",
  "Zdjęcia filmowe",
  "Montaż",
  "Produkcja",
  "Charakteryzacja",
  "Zarządzanie projektami",
  "Fotografia",
  null,
  null,
  null,
  null,
];

export default function Team() {
  return (
    <>
      <Header />
      <main>
        <section className="section team-intro">
          <div className="section-head">
            <span className="eyebrow">SHALIK VISUAL / NASZ ZESPÓŁ</span>
            <span className="eyebrow">11 OSÓB. JEDNA WSPÓLNA WIZJA.</span>
          </div>
          <h1>NIEZALEŻNE UMYSŁY.<br /><em>WSPÓLNA WIZJA.</em></h1>
          <p>Jesteśmy zespołem jedenastu kreatywnych osób. Łączymy różne umiejętności i perspektywy w każdej produkcji, od pierwszego pomysłu po ostatnie cięcie.</p>
        </section>
        <section className="section team-section" aria-labelledby="team-heading">
          <div className="section-head team-grid-heading">
            <h2 id="team-heading">Ludzie stojący za obrazem.</h2>
            <span className="eyebrow">POZNAJ SHALIK VISUAL</span>
          </div>
          <div className="team-grid">
            {profiles.map((role, index) => (
              <article className="team-card" key={index}>
                {index === 0 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/oleksandr-shaforostov.jpg" alt="Oleksandr Shaforostov" loading="lazy" width="853" height="1280"/><span className="team-photo-number" aria-hidden="true">01</span></div>
                  <div className="team-profile-heading"><h3>Oleksandr Shaforostov</h3><span className="team-role">Współzałożyciel · Operator filmowy · Fotograf</span></div>
                  <p>Oleksandr od ośmiu lat realizuje filmy, fotografuje i montuje. Łączy wiedzę inżynierską z artystycznym spojrzeniem, nadając różnorodnym projektom własny styl. Dba o techniczną precyzję i świadomie buduje obraz, w którym światło, kompozycja i rytm służą opowiadanej historii.</p>
                </> : index === 1 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/arkadiusz-pawlik.jpg" alt="Arkadiusz Pawlik" loading="lazy" width="2680" height="4016"/><span className="team-photo-number" aria-hidden="true">02</span></div>
                  <div className="team-profile-heading"><h3>Arkadiusz Pawlik</h3><span className="team-role">Współzałożyciel · Producent</span></div>
                  <p>Od ośmiu lat zajmuje się zarządzaniem projektami, sprzedażą, organizacją wydarzeń i warsztatów. Otwarty na ludzi i nowe pomysły, łatwo znajduje wspólny język z osobami z różnych środowisk. Buduje trwałe relacje i łączy właściwych ludzi, aby zamieniać twórcze plany w realizacje.</p>
                </> : index === 3 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/vlad-revich.jpg" alt="Vlad Revich" loading="lazy" width="4603" height="3069"/><span className="team-photo-number" aria-hidden="true">04</span></div>
                  <div className="team-profile-heading"><h3>Vlad Revich</h3><span className="team-role">Operator · Fotograf · Montażysta</span></div>
                  <p>Vlad to utalentowany operator, fotograf i montażysta o własnym spojrzeniu na świat. Łączy autorską wrażliwość z wizją i oczekiwaniami klienta, opowiadając jego historię poprzez przemyślane kadry, wyraziste obrazy i montaż, który nadaje całości rytm i spójny charakter.</p>
                </> : index === 5 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/izabela-juszczak.png" alt="Izabela Juszczak" loading="lazy" width="900" height="896" style={{objectPosition:'left center'}}/><span className="team-photo-number" aria-hidden="true">06</span></div>
                  <div className="team-profile-heading"><h3>Izabela Juszczak</h3><span className="team-role">Graficzka · Marketing w mediach społecznościowych</span></div>
                  <p>Izabela łączy projektowanie graficzne z organizacją produkcji. W Shalik Studio prowadzi social media, wspiera eventy i realizacje wideo. Prowadzi też autorskie studio AFEKT, tworząc spójne języki wizualne, które opowiadają historie marek i nadają im niepowtarzalny charakter.</p>
                </> : index === 6 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/adam-burkiewicz.jpg" alt="Adam Burkiewicz" loading="lazy" width="3024" height="4032"/><span className="team-photo-number" aria-hidden="true">07</span></div>
                  <div className="team-profile-heading"><h3>Adam Burkiewicz</h3><span className="team-role">Operator kamery · Fotograf · Operator drona</span></div>
                  <p>Adam to młody, ambitny filmowiec, operator kamery i drona oraz fotograf. Zajmuje się także montażem, a w terenie wspiera ekipę od strony technicznej. Poza planem aktywnie służy w Ochotniczej Straży Pożarnej w Połomi Dużej, łącząc pasję do obrazu z zaangażowaniem w pomoc innym.</p>
                </> : index === 7 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/jakub-kazusek.jpg" alt="Jakub Kazusek" loading="lazy" width="1393" height="929"/><span className="team-photo-number" aria-hidden="true">08</span></div>
                  <div className="team-profile-heading"><h3>Jakub Kazusek</h3><span className="team-role">Reżyser · Fotograf</span></div>
                  <p>Jakub jest reżyserem i fotografem o mrocznym, filmowym stylu. Pisze scenariusze, montuje, zarządza produkcją i przygotowuje projekty do premiery. W jego twórczości słowiańska mistyka spotyka się z odrobiną złotego rumu i szczyptą magii, nadając każdej historii wyjątkową atmosferę.</p>
                </> : index === 8 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/marcel-sbranchella.jpg" alt="Marcel Sbranchella" loading="lazy" width="1536" height="1152" style={{objectPosition:'70% center'}}/><span className="team-photo-number" aria-hidden="true">09</span></div>
                  <div className="team-profile-heading"><h3>Marcel Sbranchella</h3><span className="team-role">Fotograf portretowy · Mokra płyta kolodionowa</span></div>
                  <p>Marcel specjalizuje się w fotografii portretowej, zarówno cyfrowej, jak i wykonywanej XIX-wieczną techniką mokrej płyty kolodionowej. Łączy artystyczną wrażliwość z inżynierskim podejściem. Obecnie realizuje niezwykły projekt: przekształca przyczepę w aparat wielkoformatowy.</p>
                </> : index === 9 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/kasia-rokicka.png" alt="Kasia Rokicka" loading="lazy" width="1825" height="2738"/><span className="team-photo-number" aria-hidden="true">10</span></div>
                  <div className="team-profile-heading"><h3>Kasia Rokicka</h3><span className="team-role">Fotografka · Sesje kobiece, rodzinne i ciążowe</span></div>
                  <p>Kasia jest fotografką z Warszawy, specjalizującą się w sesjach kobiecych, rodzinnych i ciążowych. Jej fotografia towarzyszy kobietom na różnych etapach życia: od indywidualnych portretów po zdjęcia, które zachowują wspólne chwile, bliskość i rodzinne więzi.</p>
                </> : index === 10 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/natalia-litwiniuk-karwowska.jpg" alt="Natalia Litwiniuk-Karwowska" loading="lazy" width="4160" height="6240" style={{objectPosition:'center 55%'}}/><span className="team-photo-number" aria-hidden="true">11</span></div>
                  <div className="team-profile-heading"><h3>Natalia Litwiniuk-Karwowska</h3><span className="team-role">Tłumaczka PJM · Ekspertka dostępności</span></div>
                  <p>Natalia jest wspólniczką Kancelarii Dostępności, certyfikowaną tłumaczką PJM z 20-letnim doświadczeniem i ekspertką dostępności informacyjno-komunikacyjnej. Tłumaczy na żywo obrady parlamentarne, konferencje, gale, warsztaty oraz zajęcia akademickie.</p>
                </> : <>
                {index === 2 ? <div className="team-portrait team-portrait-photo"><img src="/media/aleksander-drozd.png" alt="Aleksander Drozd" loading="lazy" width="2075" height="3130"/><span className="team-photo-number" aria-hidden="true">03</span></div> : index === 4 ? <div className="team-portrait team-portrait-photo"><img src="/media/gabriele-giglio.jpeg" alt="Gabriele Giglio" loading="lazy" width="800" height="800"/><span className="team-photo-number" aria-hidden="true">05</span></div> : (
                <div className="team-portrait" role="img" aria-label={`Portret członka zespołu ${index + 1} — wkrótce`}>
                  <span className="team-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span className="eyebrow">PORTRET WKRÓTCE</span>
                </div>
                )}
                <div className="team-profile-heading">
                  <h3>{index === 2 ? 'Aleksander Drozd' : index === 4 ? 'Gabriele Giglio' : "Imię i nazwisko wkrótce"}</h3>
                  <span className="team-role">{index === 2 ? "Montażysta · Operator kamery · Fotograf · Współzałożyciel" : index === 4 ? "Projektant 3D · VR · AR" : role ?? "Rola do potwierdzenia"}</span>
                </div>
                <p>{index === 2 ? "Aleksander to młody, ambitny operator i montażysta, który ukończył szkołę filmową na kierunku sztuki operatorsko-montażowej. Wnosi do zespołu świeże spojrzenie i kreatywne rozwiązania, nadając projektom energię, nowoczesny charakter oraz autorski, wyrazisty styl wizualny." : index === 4 ? "Gabriele tworzy modele 3D, tekstury, rigging i animacje dla VR, AR i XR. Zajmuje się również stereoskopią, autostereoskopią, obrazem lentikularnym i holograficznym, montażem oraz postprodukcją. Komponuje i aranżuje autorską muzykę, a także realizuje druk 3D i nowe prototypy." : "Krótki opis wkrótce."}</p>
                </>}
              </article>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

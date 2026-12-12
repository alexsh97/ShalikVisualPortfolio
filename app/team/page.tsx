import type { Metadata } from 'next';
import { Header, Contact, Footer } from '../shared';

export const metadata: Metadata = {
  title: 'Our Team — Shalik Visual',
  description: 'Meet the eleven creatives behind Shalik Visual, an independent film and visual production team.',
};

const profiles = [
  'Director',
  'Camera operator',
  'Editor',
  'Producer',
  'Makeup artist',
  'Project manager',
  'Photographer',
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
            <span className="eyebrow">SHALIK VISUAL / OUR TEAM</span>
            <span className="eyebrow">11 PEOPLE. ONE SHARED VISION.</span>
          </div>
          <h1>INDEPENDENT MINDS.<br /><em>SHARED VISION.</em></h1>
          <p>We’re a team of eleven creatives bringing different skills and perspectives to every production, from the first idea to the final cut.</p>
        </section>
        <section className="section team-section" aria-labelledby="team-heading">
          <div className="section-head team-grid-heading">
            <h2 id="team-heading">The people behind the picture.</h2>
            <span className="eyebrow">MEET SHALIK VISUAL</span>
          </div>
          <div className="team-grid">
            {profiles.map((role, index) => (
              <article className="team-card" key={index}>
                {index === 0 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/oleksandr-shaforostov.jpg" alt="Oleksandr Shaforostov" loading="lazy" width="853" height="1280"/><span className="team-photo-number" aria-hidden="true">01</span></div>
                  <div className="team-profile-heading"><h3>Oleksandr Shaforostov</h3><span className="team-role">Co-founder · Cinematographer · Photographer</span></div>
                  <p>Oleksandr brings eight years of experience in filmmaking, photography and editing to every production. Combining engineering knowledge with an artistic eye, he gives projects a distinctive visual style, balancing technical precision with a thoughtful approach to storytelling.</p>
                </> : index === 1 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/arkadiusz-pawlik.jpg" alt="Arkadiusz Pawlik" loading="lazy" width="2680" height="4016"/><span className="team-photo-number" aria-hidden="true">02</span></div>
                  <div className="team-profile-heading"><h3>Arkadiusz Pawlik</h3><span className="team-role">Co-founder · Producer</span></div>
                  <p>With eight years in project management, sales, events and workshops, he connects people and ideas. Open-minded and approachable, he finds common ground across backgrounds, builds lasting relationships and brings the right people together to turn creative plans into productions.</p>
                </> : index === 3 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/vlad-revich.jpg" alt="Vlad Revich" loading="lazy" width="4603" height="3069"/><span className="team-photo-number" aria-hidden="true">04</span></div>
                  <div className="team-profile-heading"><h3>Vlad Revich</h3><span className="team-role">Cinematographer · Photographer · Editor</span></div>
                  <p>Vlad is a talented cinematographer, photographer and editor with a distinctive way of seeing the world. He combines his creative perspective with each client's vision, shaping their story through thoughtful framing, expressive imagery and editing that brings it all together.</p>
                </> : index === 5 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/izabela-juszczak.png" alt="Izabela Juszczak" loading="lazy" width="900" height="896" style={{objectPosition:'left center'}}/><span className="team-photo-number" aria-hidden="true">06</span></div>
                  <div className="team-profile-heading"><h3>Izabela Juszczak</h3><span className="team-role">Graphic Designer · Social Media Marketing</span></div>
                  <p>Izabela combines graphic design with production management. At Shalik Studio, she handles social media and supports events and video shoots. She also runs AFEKT, creating distinctive visual identities that help brands tell their stories through cohesive, expressive design.</p>
                </> : index === 6 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/adam-burkiewicz.jpg" alt="Adam Burkiewicz" loading="lazy" width="3024" height="4032"/><span className="team-photo-number" aria-hidden="true">07</span></div>
                  <div className="team-profile-heading"><h3>Adam Burkiewicz</h3><span className="team-role">Camera operator · Photographer · Drone operator</span></div>
                  <p>Adam is a young, ambitious filmmaker who works behind the camera, flies drones and edits footage. He combines photography with hands-on technical support on location. Beyond production, he actively serves with the Volunteer Fire Brigade in Połomia Duża, bringing commitment to both roles.</p>
                </> : index === 7 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/jakub-kazusek.jpg" alt="Jakub Kazusek" loading="lazy" width="1393" height="929"/><span className="team-photo-number" aria-hidden="true">08</span></div>
                  <div className="team-profile-heading"><h3>Jakub Kazusek</h3><span className="team-role">Director · Photographer</span></div>
                  <p>Jakub is a director and photographer with a dark, cinematic style. He also writes scripts, edits, manages productions and prepares projects for release. His work blends Slavic mystique with a dash of golden rum and a touch of magic, giving each story a distinctive atmosphere.</p>
                </> : index === 8 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/marcel-sbranchella.jpg" alt="Marcel Sbranchella" loading="lazy" width="1536" height="1152" style={{objectPosition:'70% center'}}/><span className="team-photo-number" aria-hidden="true">09</span></div>
                  <div className="team-profile-heading"><h3>Marcel Sbranchella</h3><span className="team-role">Portrait photographer · Wet plate collodion</span></div>
                  <p>Marcel specialises in portrait photography, working with both digital techniques and the nineteenth-century wet plate collodion process. He combines an artistic eye with an engineering mindset and is currently transforming a trailer into a large-format camera.</p>
                </> : index === 9 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/kasia-rokicka.png" alt="Kasia Rokicka" loading="lazy" width="1825" height="2738"/><span className="team-photo-number" aria-hidden="true">10</span></div>
                  <div className="team-profile-heading"><h3>Kasia Rokicka</h3><span className="team-role">Photographer · Women, families &amp; maternity</span></div>
                  <p>Kasia is a Warsaw-based photographer specialising in women's portraits, family photography and maternity sessions. Her work celebrates women at different stages of life, from individual portraits to images that preserve the shared moments and close bonds of family life.</p>
                </> : index === 10 ? <>
                  <div className="team-portrait team-portrait-photo"><img src="/media/natalia-litwiniuk-karwowska.jpg" alt="Natalia Litwiniuk-Karwowska" loading="lazy" width="4160" height="6240" style={{objectPosition:'center 55%'}}/><span className="team-photo-number" aria-hidden="true">11</span></div>
                  <div className="team-profile-heading"><h3>Natalia Litwiniuk-Karwowska</h3><span className="team-role">PJM interpreter · Accessibility expert</span></div>
                  <p>Natalia is a partner at Kancelaria Dostępności, a certified Polish Sign Language (PJM) interpreter with 20 years of experience and an information and communication accessibility expert. She interprets parliamentary proceedings, conferences, galas, workshops and university classes live.</p>
                </> : <>
                {index === 2 ? <div className="team-portrait team-portrait-photo"><img src="/media/aleksander-drozd.png" alt="Aleksander Drozd" loading="lazy" width="2075" height="3130"/><span className="team-photo-number" aria-hidden="true">03</span></div> : index === 4 ? <div className="team-portrait team-portrait-photo"><img src="/media/gabriele-giglio.jpeg" alt="Gabriele Giglio" loading="lazy" width="800" height="800"/><span className="team-photo-number" aria-hidden="true">05</span></div> : (
                <div className="team-portrait" role="img" aria-label={`Portrait to be added for team member ${index + 1}`}>
                  <span className="team-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span className="eyebrow">PORTRAIT COMING SOON</span>
                </div>
                )}
                <div className="team-profile-heading">
                  <h3>{index === 2 ? 'Aleksander Drozd' : index === 4 ? 'Gabriele Giglio' : 'Name to be added'}</h3>
                  <span className="team-role">{index === 2 ? 'Editor · Camera operator · Photographer · Co-founder' : index === 4 ? '3D Digital Designer · VR · AR' : role ?? 'Role to be confirmed'}</span>
                </div>
                <p>{index === 2 ? 'Aleksander is a young, ambitious camera operator and editor with a film school education in cinematography and editing. He brings a fresh perspective and creative solutions to the team, giving each project energy, a modern, visually engaging feel and a distinctive visual character.' : index === 4 ? 'Gabriele creates 3D models, textures, rigs and animation for immersive VR, AR and XR. His work spans stereoscopy, autostereoscopy, lenticular and holographic visuals, video editing and post-production. He also composes and arranges music, and develops 3D prints and prototypes.' : 'Personal introduction coming soon.'}</p>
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

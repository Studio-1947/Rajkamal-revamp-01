import type { Metadata } from "next";
import { StripScript } from "@/components/content/behaviours";

/* Ported from the static public/about/index.html. */

export const metadata: Metadata = { title: "About Us — The Legacy" };

export default function AboutPage() {
  return (
    <>
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>About Us</b><span>/</span><span lang="hi">The Legacy</span>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">Our Story • हमारी कहानी</p>
            <h1 className="cnt-hero__title">सात दशकों की साहित्य साधना<br /><span style={{fontSize: '0.75em', opacity: '0.85', fontWeight: 500}}>Seven Decades of Hindi Literature</span></h1>
            <p className="cnt-hero__sub">Founded in 1947 alongside an independent India, Rajkamal Prakashan Samuh is South Asia’s foremost Hindi-language publishing house — dedicated to celebrating the soul of the language and championing authors who question, imagine, and inspire.</p>
          </section>
          <div className="cnt-grid">
            <aside className="cnt-side">
              <p className="cnt-side__title">On This Page</p>
              <ul className="cnt-side__nav">
                <li><a className="cnt-side__link is-active" href="#legacy">The Legacy</a></li>
                <li><a className="cnt-side__link" href="#milestones">Milestones</a></li>
                <li><a className="cnt-side__link" href="#imprints">Our Imprints</a></li>
                <li><a className="cnt-side__link" href="/about/team/">Meet Our Team →</a></li>
                <li><a className="cnt-side__link" href="#offices">Offices &amp; Reach</a></li>
              </ul>
            </aside>
            <div className="cnt-content">
              {/* Legacy narrative */}
              <section className="cnt-section" id="legacy">
                <div className="cnt-section__head">
                  <h2 className="cnt-section__title">The Legacy</h2>
                  <p className="cnt-section__sub">Born with independence, dedicated to literature</p>
                </div>
                <div className="cnt-card cnt-prose">
                  <p><strong>Founded in 1947</strong>, Rajkamal Prakashan was born alongside an independent India. Its founders believed that language is the soul of a nation, and that Hindi — spoken and read by hundreds of millions — deserved a publishing house wholly dedicated to its flourishing.</p>
                  <blockquote>“From its earliest years the press championed writers who questioned, imagined, and challenged — authors whose words gave shape to the anxieties and aspirations of post-Partition India.”</blockquote>
                  <p>From its inception, the house championed foundational authors such as <strong>Munshi Premchand, Harishankar Parsai, Nirmal Verma, Mannu Bhandari, Kamleshwar, Phanishwar Nath Renu, Bhisham Sahni, Krishna Sobti, and Kedarnath Singh</strong>.</p>
                  <p>Today the <strong>Rajkamal Prakashan Group</strong> — which proudly includes Radhakrishna Prakashan and Lokbharti Prakashan — is the custodian of a living catalogue of over <strong>10,000 titles</strong> spanning literary fiction, poetry, biography, social history, philosophy, children's literature, and translated world classics. Every year we add hundreds of vibrant new voices to that national conversation.</p>
                </div>
              </section>
              {/* Milestones timeline */}
              <section className="cnt-section" id="milestones">
                <div className="cnt-section__head">
                  <h2 className="cnt-section__title">A Journey Through Time</h2>
                  <p className="cnt-section__sub">Key milestones across 75+ years of publishing</p>
                </div>
                <div className="cnt-card">
                  <div className="cnt-timeline">
                    <div className="cnt-tl-item">
                      <span className="cnt-tl-year">1947</span>
                      <h3 className="cnt-tl-title">Foundation in New Delhi</h3>
                      <p className="cnt-tl-desc">Rajkamal Prakashan is founded in New Delhi — the same year India gains independence — with a single conviction: Hindi literature deserves a world-class publisher.</p>
                    </div>
                    <div className="cnt-tl-item">
                      <span className="cnt-tl-year">1960s</span>
                      <h3 className="cnt-tl-title">Home of Progressive Fiction</h3>
                      <p className="cnt-tl-desc">The house becomes the definitive home of the Nayi Kahani and progressive Hindi literary movements, publishing landmark novels and short story collections that defined modern Indian thought.</p>
                    </div>
                    <div className="cnt-tl-item">
                      <span className="cnt-tl-year">1980s</span>
                      <h3 className="cnt-tl-title">World Classics &amp; Contemporary Poetry</h3>
                      <p className="cnt-tl-desc">Major expansion into modern poetry, social non-fiction, philosophy, and translated world literature from Russian, French, German, and Indian languages, building one of the nation’s deepest literary backlists.</p>
                    </div>
                    <div className="cnt-tl-item">
                      <span className="cnt-tl-year">2000s</span>
                      <h3 className="cnt-tl-title">Radhakrishna &amp; Lokbharti Join the Family</h3>
                      <p className="cnt-tl-desc">Radhakrishna Prakashan and Lokbharti Prakashan join the Rajkamal Group, broadening our publishing spectrum to encompass popular fiction, grassroots sociology, and essential academic textbooks.</p>
                    </div>
                    <div className="cnt-tl-item">
                      <span className="cnt-tl-year">2010s</span>
                      <h3 className="cnt-tl-title">Digital Editions &amp; E-Books</h3>
                      <p className="cnt-tl-desc">Pioneered high-quality Unicode Hindi e-books, print-on-demand accessibility, and online direct-to-reader distribution across India and worldwide diaspora communities.</p>
                    </div>
                    <div className="cnt-tl-item">
                      <span className="cnt-tl-year">Today</span>
                      <h3 className="cnt-tl-title">10,000+ Active Titles &amp; Global Readers</h3>
                      <p className="cnt-tl-desc">With South Asia's most respected literary catalog, Rajkamal continues to publish hundreds of new works every year, organizing literature festivals, book fairs, and author dialogues nationwide.</p>
                    </div>
                  </div>
                </div>
              </section>
              {/* Our Imprints */}
              <section className="cnt-section" id="imprints">
                <div className="cnt-section__head">
                  <h2 className="cnt-section__title">Our Family of Imprints</h2>
                  <p className="cnt-section__sub">Distinct publishing imprints unified by literary excellence</p>
                </div>
                <div className="cnt-card">
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 14}}>
                    <a href="/publications/imprint/?id=rajkamal-prakashan" className="cnt-card" style={{padding: 16, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12}}>
                      <img src="/publications/logos/rajkamal-prakashan.png" alt="" width={36} height={36} style={{objectFit: 'contain', borderRadius: 8, background: '#fff', padding: 2, border: '1px solid var(--cnt-border)'}} />
                      <div><b style={{display: 'block', fontSize: '0.92rem', color: 'var(--cnt-text)'}}>Rajkamal</b><span style={{fontSize: '0.78rem', color: 'var(--cnt-mute)'}}>3,250+ titles</span></div>
                    </a> <a href="/publications/imprint/?id=radhakrishna-prakashan" className="cnt-card" style={{padding: 16, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12}}>
                      <img src="/publications/logos/radhakrishna-prakashan.png" alt="" width={36} height={36} style={{objectFit: 'contain', borderRadius: 8, background: '#fff', padding: 2, border: '1px solid var(--cnt-border)'}} />
                      <div><b style={{display: 'block', fontSize: '0.92rem', color: 'var(--cnt-text)'}}>Radhakrishna</b><span style={{fontSize: '0.78rem', color: 'var(--cnt-mute)'}}>1,150+ titles</span></div>
                    </a> <a href="/publications/imprint/?id=lokbharti-prakashan" className="cnt-card" style={{padding: 16, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12}}>
                      <img src="/publications/logos/lokbharti-prakashan.png" alt="" width={36} height={36} style={{objectFit: 'contain', borderRadius: 8, background: '#fff', padding: 2, border: '1px solid var(--cnt-border)'}} />
                      <div><b style={{display: 'block', fontSize: '0.92rem', color: 'var(--cnt-text)'}}>Lokbharti</b><span style={{fontSize: '0.78rem', color: 'var(--cnt-mute)'}}>1,220+ titles</span></div>
                    </a> <a href="/publications/imprint/?id=sarthak" className="cnt-card" style={{padding: 16, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12}}>
                      <img src="/publications/logos/sarthak.png" alt="" width={36} height={36} style={{objectFit: 'contain', borderRadius: 8, background: '#fff', padding: 2, border: '1px solid var(--cnt-border)'}} />
                      <div><b style={{display: 'block', fontSize: '0.92rem', color: 'var(--cnt-text)'}}>Sarthak</b><span style={{fontSize: '0.78rem', color: 'var(--cnt-mute)'}}>50+ titles</span></div>
                    </a> <a href="/publications/imprint/?id=funda" className="cnt-card" style={{padding: 16, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12}}>
                      <img src="/publications/logos/funda.png" alt="" width={36} height={36} style={{objectFit: 'contain', borderRadius: 8, background: '#fff', padding: 2, border: '1px solid var(--cnt-border)'}} />
                      <div><b style={{display: 'block', fontSize: '0.92rem', color: 'var(--cnt-text)'}}>Funda</b><span style={{fontSize: '0.78rem', color: 'var(--cnt-mute)'}}>Children's books</span></div>
                    </a> <a href="/publications/" className="cnt-card" style={{padding: 16, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12, background: 'var(--cnt-soft)'}}>
                      <span style={{fontSize: '1.4rem'}}>📚</span>
                      <div><b style={{display: 'block', fontSize: '0.92rem', color: 'var(--cnt-accent)'}}>All 12 Imprints →</b><span style={{fontSize: '0.78rem', color: 'var(--cnt-mute)'}}>View full directory</span></div>
                    </a>
                  </div>
                </div>
              </section>
              {/* Team preview */}
              <section className="cnt-section">
                <div className="cnt-card" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, background: 'linear-gradient(135deg,rgba(160,54,31,0.06),transparent)'}}>
                  <div>
                    <h3 style={{margin: '0 0 6px', fontSize: '1.15rem', color: 'var(--cnt-text)'}}>Meet the Literary Stewards</h3>
                    <p style={{margin: 0, fontSize: '0.92rem', color: 'var(--cnt-mute)'}}>Discover the dedicated editors, designers, and curators behind every publication.</p>
                  </div>
                  <a className="cnt-btn cnt-btn--primary" href="/about/team/">Meet Our Team →</a>
                </div>
              </section>
              {/* Offices */}
              <section className="cnt-section" id="offices">
                <div className="cnt-section__head">
                  <h2 className="cnt-section__title">Offices &amp; Presence</h2>
                  <p className="cnt-section__sub">Connecting with readers, institutions, and booksellers across India</p>
                </div>
                <div className="cnt-offices">
                  <div className="cnt-office-card">
                    <h4>Head Office — New Delhi</h4>
                    <p>1-B, Netaji Subhash Marg, Daryaganj<br />New Delhi — 110002, India<br /><b>Phone:</b> 011 4263 8228 / +91 98102 81912<br /><b>Email:</b> info@rajkamalprakashan.com</p>
                  </div>
                  <div className="cnt-office-card">
                    <h4>Branch Office — Patna</h4>
                    <p>Ashok Rajpath, Patna<br />Bihar — 800004<br />Serving Bihar, Jharkhand &amp; Eastern India cultural networks.</p>
                  </div>
                  <div className="cnt-office-card">
                    <h4>Branch Office — Prayagraj</h4>
                    <p>Lokbharti Campus, Prayagraj<br />Uttar Pradesh — 211001<br />The historic heartland of Hindi publishing and academic titles.</p>
                  </div>
                  <div className="cnt-office-card">
                    <h4>Regional Office — Mumbai</h4>
                    <p>Fort / Dadar Literary Hub, Mumbai<br />Maharashtra — 400001<br />Connecting Western India, film &amp; drama translations.</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <StripScript />
    </>
  );
}

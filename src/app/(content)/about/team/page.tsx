import type { Metadata } from "next";


/* Ported from the static public/about/team/index.html. */

export const metadata: Metadata = { title: "Meet Our Team" };

export default function AboutTeamPage() {
  return (
    <>
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><a href="/about/">About Us</a><span>/</span><b>Meet Our Team</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">The People Behind The Books • हमारी टीम</p>
            <h1 className="cnt-hero__title">Meet Our Team / हमारी टीम</h1>
            <p className="cnt-hero__sub">The editors, literary curators, designers, typographers, and cultural workers committed to bringing the finest works in South Asian literature to readers across the world.</p>
          </section>
          {/* Leadership */}
          <section className="cnt-section">
            <div className="cnt-section__head">
              <h2 className="cnt-section__title">Leadership &amp; Vision</h2>
              <p className="cnt-section__sub">Guiding the publishing house into its eighth decade</p>
            </div>
            <div className="cnt-team">
              <div className="cnt-member">
                <div className="cnt-member__avatar">AM</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="cnt-member">
                <div className="cnt-member__avatar">AL</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="cnt-member">
                <div className="cnt-member__avatar">RK</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>
          </section>
          {/* Editorial Board */}
          <section className="cnt-section">
            <div className="cnt-section__head">
              <h2 className="cnt-section__title">Editorial &amp; Language Curators</h2>
              <p className="cnt-section__sub">Dedicated to editorial precision, language integrity, and author collaboration</p>
            </div>
            <div className="cnt-team">
              <div className="cnt-member">
                <div className="cnt-member__avatar">PS</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="cnt-member">
                <div className="cnt-member__avatar">AP</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="cnt-member">
                <div className="cnt-member__avatar">VK</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="cnt-member">
                <div className="cnt-member__avatar">MS</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>
          </section>
          {/* Design & Production */}
          <section className="cnt-section">
            <div className="cnt-section__head">
              <h2 className="cnt-section__title">Design, Production &amp; Outreach</h2>
              <p className="cnt-section__sub">Crafting beautiful books with tactile typography and care</p>
            </div>
            <div className="cnt-team">
              <div className="cnt-member">
                <div className="cnt-member__avatar">RS</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="cnt-member">
                <div className="cnt-member__avatar">DK</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className="cnt-member">
                <div className="cnt-member__avatar">NT</div>
                <h3 className="cnt-member__name">Lorem Ipsum</h3>
                <p className="cnt-member__role">Lorem Ipsum</p>
                <p className="cnt-member__bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>
          </section>
          {/* Join Us */}
          <section className="cnt-section">
            <div className="cnt-card" style={{textAlign: 'center', padding: '36px 20px'}}>
              <h3 style={{margin: '0 0 8px', fontSize: '1.3rem', color: 'var(--cnt-text)'}}>Work With Us</h3>
              <p style={{margin: '0 auto 20px', maxWidth: '54ch', fontSize: '0.95rem', color: 'var(--cnt-mute)'}}>We are always eager to connect with passionate editors, copy-editors, Devanagari typographers, translators, and literary interns.</p>
              <a className="cnt-btn cnt-btn--primary" href="mailto:info@rajkamalprakashan.com?subject=Work%20With%20Us">Get in Touch (info@rajkamalprakashan.com)</a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { NotifyButtons } from "@/components/content/behaviours";

/* Ported from the static public/coming-soon/index.html. */

export const metadata: Metadata = { title: "Coming Soon & Press" };

export default function ComingSoonPage() {
  return (
    <>
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>Coming Soon</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">Forthcoming Titles • आगामी प्रकाशन</p>
            <h1 className="cnt-hero__title">Coming Soon &amp; Forthcoming Titles</h1>
            <p className="cnt-hero__sub">A preview of eagerly anticipated novels, poetry anthologies, historical biographies, and translated masterworks scheduled for release in upcoming publishing seasons.</p>
          </section>
          {/* Upcoming books grid */}
          <section className="cnt-section">
            <div className="cnt-section__head">
              <h2 className="cnt-section__title">Anticipated Releases (Winter 2026 – Spring 2027)</h2>
              <p className="cnt-section__sub">Pre-release information and advance reading notices</p>
            </div>
            <div className="cnt-downloads">
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <span className="cnt-dl-card__badge">Fiction • Novel</span> <span style={{fontSize: '0.75rem', fontWeight: 600, color: 'var(--cnt-accent)'}}>November 2026</span>
                </div>
                <h2 className="cnt-dl-card__title">नील नदी के किनारे<br /><span style={{fontSize: '0.85em', fontWeight: 500, color: 'var(--cnt-mute)'}}>Neel Nadi Ke Kinare</span></h2>
                <p className="cnt-dl-card__meta"><b>Author:</b> प्रत्यक्षा (Pratyaksha)<br />A panoramic novel exploring migration, memory, and cultural cross-currents between the Nile and the Ganges.</p>
                <div className="cnt-dl-card__actions">
                  <button type="button" className="cnt-btn cnt-btn--primary" data-notify="Neel Nadi Ke Kinare">Notify Me</button> <a className="cnt-btn cnt-btn--ghost" href="/books/">Browse Books</a>
                </div>
              </article>
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <span className="cnt-dl-card__badge">Translation • World Classics</span> <span style={{fontSize: '0.75rem', fontWeight: 600, color: 'var(--cnt-accent)'}}>December 2026</span>
                </div>
                <h2 className="cnt-dl-card__title">चेख़व की चुनिंदा कहानियाँ — खंड 3<br /><span style={{fontSize: '0.85em', fontWeight: 500, color: 'var(--cnt-mute)'}}>Chekhov Ki Kahaniyan Vol. 3</span></h2>
                <p className="cnt-dl-card__meta"><b>Translated by:</b> मदन सोनी (Madan Soni)<br />The third volume of Anton Chekhov’s definitive collected short fiction translated directly from original Russian manuscripts.</p>
                <div className="cnt-dl-card__actions">
                  <button type="button" className="cnt-btn cnt-btn--primary" data-notify="Chekhov Ki Kahaniyan Vol. 3">Notify Me</button> <a className="cnt-btn cnt-btn--ghost" href="/books/">Browse Books</a>
                </div>
              </article>
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <span className="cnt-dl-card__badge">Poetry Anthology</span> <span style={{fontSize: '0.75rem', fontWeight: 600, color: 'var(--cnt-accent)'}}>January 2027</span>
                </div>
                <h2 className="cnt-dl-card__title">शब्दों का आकाश<br /><span style={{fontSize: '0.85em', fontWeight: 500, color: 'var(--cnt-mute)'}}>Shabdon Ka Aakash</span></h2>
                <p className="cnt-dl-card__meta"><b>Editor:</b> मंगलेश डबराल स्मृति न्यास<br />A monumental anthology celebrating fifty contemporary voices in post-2000 Hindi poetry.</p>
                <div className="cnt-dl-card__actions">
                  <button type="button" className="cnt-btn cnt-btn--primary" data-notify="Shabdon Ka Aakash">Notify Me</button> <a className="cnt-btn cnt-btn--ghost" href="/books/">Browse Books</a>
                </div>
              </article>
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <span className="cnt-dl-card__badge">Non-Fiction • History</span> <span style={{fontSize: '0.75rem', fontWeight: 600, color: 'var(--cnt-accent)'}}>February 2027</span>
                </div>
                <h2 className="cnt-dl-card__title">आधुनिक भारत का वैचारिक संघर्ष<br /><span style={{fontSize: '0.85em', fontWeight: 500, color: 'var(--cnt-mute)'}}>Ideological Struggles of Modern India</span></h2>
                <p className="cnt-dl-card__meta"><b>Author:</b> प्रो. सुधीर चंद्र (Prof. Sudhir Chandra)<br />An essential historical inquiry examining 19th and 20th century Indian socio-religious and literary reform debates.</p>
                <div className="cnt-dl-card__actions">
                  <button type="button" className="cnt-btn cnt-btn--primary" data-notify="Ideological Struggles of Modern India">Notify Me</button> <a className="cnt-btn cnt-btn--ghost" href="/books/">Browse Books</a>
                </div>
              </article>
            </div>
          </section>
          {/* Press and Media Releases */}
          <section className="cnt-section">
            <div className="cnt-section__head">
              <h2 className="cnt-section__title">Press Releases &amp; Literary Notices</h2>
              <p className="cnt-section__sub">Announcements from the Rajkamal Press Office</p>
            </div>
            <div className="cnt-card">
              <ul style={{listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 18}}>
                <li style={{borderBottom: '1px solid var(--cnt-border)', paddingBottom: 16}}>
                  <span style={{fontSize: '0.78rem', fontWeight: 700, color: 'var(--cnt-accent)'}}>PRESS RELEASE • 15 SEPTEMBER 2026</span>
                  <h3 style={{margin: '4px 0 6px', fontSize: '1.08rem', color: 'var(--cnt-text)'}}>Rajkamal Prakashan Announces Hindi Pakhwara Literary Honours</h3>
                  <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Annual awards instituted to celebrate emerging critical essayists and first-time novelists writing in Hindi and regional dialects.</p>
                </li>
                <li style={{borderBottom: '1px solid var(--cnt-border)', paddingBottom: 16}}>
                  <span style={{fontSize: '0.78rem', fontWeight: 700, color: 'var(--cnt-accent)'}}>ANNOUNCEMENT • 28 AUGUST 2026</span>
                  <h3 style={{margin: '4px 0 6px', fontSize: '1.08rem', color: 'var(--cnt-text)'}}>Arundhati Roy’s ‘Meri Maan Meri Gangster’ Crosses 50,000 Copies in First Month</h3>
                  <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>The landmark Hindi edition translated by Prabhat Singh receives overwhelming reader acclaim and multiple reprint runs.</p>
                </li>
                <li>
                  <span style={{fontSize: '0.78rem', fontWeight: 700, color: 'var(--cnt-accent)'}}>MEDIA NOTICE • 10 AUGUST 2026</span>
                  <h3 style={{margin: '4px 0 6px', fontSize: '1.08rem', color: 'var(--cnt-text)'}}>Kitab Teras 2026 Edition Dates Revealed</h3>
                  <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>The annual celebration of book buying and author dialogues will take place across 100+ partner bookstores and online from 10–20 October.</p>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      <NotifyButtons />
    </>
  );
}

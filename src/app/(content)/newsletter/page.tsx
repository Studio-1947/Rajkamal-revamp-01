import type { Metadata } from "next";
import { NewsletterForm } from "@/components/content/behaviours";

/* Ported from the static public/newsletter/index.html. */

export const metadata: Metadata = { title: "Prakashan Samachar — Newsletter" };

export default function NewsletterPage() {
  return (
    <>
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>Newsletter</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">Literary Monthly • मासिक पत्रिका</p>
            <h1 className="cnt-hero__title">Prakashan Samachar / प्रकाशन समाचार</h1>
            <p className="cnt-hero__sub">Our flagship monthly literary periodical featuring intimate author conversations, excerpt previews, critical dialogues, and announcements from across the Hindi cultural landscape.</p>
          </section>
          {/* Subscription card */}
          <section className="cnt-section">
            <div className="cnt-card" style={{padding: 28}}>
              <h2 style={{margin: '0 0 6px', fontSize: '1.3rem', color: 'var(--cnt-text)'}}>Subscribe to Prakashan Samachar</h2>
              <p style={{margin: '0 0 20px', fontSize: '0.92rem', color: 'var(--cnt-mute)'}}>Receive free monthly digital issues, exclusive author interviews, and seasonal discount previews directly in your inbox.</p>
              <form id="nlForm" noValidate style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr)) auto', gap: 12, alignItems: 'end'}}>
                <div>
                  <label htmlFor="nlName" style={{display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600}}>Your Name</label> <input id="nlName" name="name" type="text" data-rule="name" placeholder="Enter your full name" required style={{width: '100%', height: 46, padding: '8px 14px', border: '1.5px solid var(--cnt-border)', borderRadius: 12, background: 'transparent', color: 'inherit', font: 'inherit', outline: 'none'}} />
                </div>
                <div>
                  <label htmlFor="nlEmail" style={{display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600}}>Email Address</label> <input id="nlEmail" name="email" type="email" placeholder="name@example.com" required style={{width: '100%', height: 46, padding: '8px 14px', border: '1.5px solid var(--cnt-border)', borderRadius: 12, background: 'transparent', color: 'inherit', font: 'inherit', outline: 'none'}} />
                </div>
                <button type="submit" className="cnt-btn cnt-btn--primary" style={{height: 46, padding: '0 24px'}}>Subscribe Free</button>
              </form>
              <p id="nlStatus" style={{margin: '12px 0 0', fontSize: '0.85rem', display: 'none'}} />
            </div>
          </section>
          {/* Archive Editions */}
          <section className="cnt-section">
            <div className="cnt-section__head">
              <h2 className="cnt-section__title">Our Monthly Archive</h2>
              <p className="cnt-section__sub">Explore past issues of Prakashan Samachar</p>
            </div>
            <div className="cnt-downloads">
              {/* Edition 1 */}
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <div className="cnt-dl-card__ic">
                    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                  </div>
                  <span className="cnt-dl-card__badge">2024 Archive</span>
                </div>
                <h2 className="cnt-dl-card__title">July to November 2024</h2>
                <p className="cnt-dl-card__meta">Special festive edition covering Hindi Pakhwara, Kitab Teras announcements, and extensive conversations with contemporary novelists.</p>
                <div className="cnt-dl-card__actions">
                  <a className="cnt-btn cnt-btn--primary" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/b3e279fd-9ace-49ed-8e7b-2f1dae1dff3f-prakashan-samachar-july-nov-2024-compressed.pdf" target="_blank" rel="noopener noreferrer">View PDF</a> <a className="cnt-btn cnt-btn--ghost" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/b3e279fd-9ace-49ed-8e7b-2f1dae1dff3f-prakashan-samachar-july-nov-2024-compressed.pdf" download="prakashan-samachar-july-nov-2024.pdf">Download</a>
                </div>
              </article>
              {/* Edition 2 */}
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <div className="cnt-dl-card__ic">
                    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                  </div>
                  <span className="cnt-dl-card__badge">2024 Archive</span>
                </div>
                <h2 className="cnt-dl-card__title">June 2024</h2>
                <p className="cnt-dl-card__meta">Focus on summer poetry selections, youth writing initiatives, and retrospectives on progressive literary icons.</p>
                <div className="cnt-dl-card__actions">
                  <a className="cnt-btn cnt-btn--primary" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/7c6b38e5-e00e-4370-80b9-4700e370c37e-prakashan-samachar-june-2024.pdf" target="_blank" rel="noopener noreferrer">View PDF</a> <a className="cnt-btn cnt-btn--ghost" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/7c6b38e5-e00e-4370-80b9-4700e370c37e-prakashan-samachar-june-2024.pdf" download="prakashan-samachar-june-2024.pdf">Download</a>
                </div>
              </article>
              {/* Edition 3 */}
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <div className="cnt-dl-card__ic">
                    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                  </div>
                  <span className="cnt-dl-card__badge">2024 Archive</span>
                </div>
                <h2 className="cnt-dl-card__title">April to May 2024</h2>
                <p className="cnt-dl-card__meta">World Book Day retrospective, literary translation dialogues, and reviews of newly translated international classics.</p>
                <div className="cnt-dl-card__actions">
                  <a className="cnt-btn cnt-btn--primary" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/eb8cfa1d-6747-409f-9e28-93a73e4d0333-prakashan-samachar-apr-may-2024.pdf" target="_blank" rel="noopener noreferrer">View PDF</a> <a className="cnt-btn cnt-btn--ghost" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/eb8cfa1d-6747-409f-9e28-93a73e4d0333-prakashan-samachar-apr-may-2024.pdf" download="prakashan-samachar-apr-may-2024.pdf">Download</a>
                </div>
              </article>
              {/* Edition 4 */}
              <article className="cnt-dl-card">
                <div className="cnt-dl-card__top">
                  <div className="cnt-dl-card__ic">
                    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                  </div>
                  <span className="cnt-dl-card__badge">2024 Archive</span>
                </div>
                <h2 className="cnt-dl-card__title">January to March 2024</h2>
                <p className="cnt-dl-card__meta">New Delhi World Book Fair special edition, featuring keynote transcripts, author signings schedule, and centenary tributes.</p>
                <div className="cnt-dl-card__actions">
                  <a className="cnt-btn cnt-btn--primary" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/6e1959e3-22a0-44e0-9f28-1fffeeb1a3d1-prakashan-samachar-jan-mar-2024.pdf" target="_blank" rel="noopener noreferrer">View PDF</a> <a className="cnt-btn cnt-btn--ghost" href="https://images.rajkamalprakashan.com/newsletters/2026/07/13/6e1959e3-22a0-44e0-9f28-1fffeeb1a3d1-prakashan-samachar-jan-mar-2024.pdf" download="prakashan-samachar-jan-mar-2024.pdf">Download</a>
                </div>
              </article>
            </div>
          </section>
        </div>
      </main>
      <NewsletterForm />
    </>
  );
}

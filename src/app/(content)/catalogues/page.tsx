import type { Metadata } from "next";
import { PageStyles } from "@/components/site/SiteDocument";
import { CatalogueShare } from "@/components/content/behaviours";

/* Ported from the static public/catalogues/index.html. */

export const metadata: Metadata = { title: "Catalogues & Lists" };

export default function CataloguesPage() {
  return (
    <>
      <PageStyles hrefs={["/catalogues/catalogues.css?v=3"]} />
      <main className="hp-main cnt-main cat-main">
        {/* hero: edge to edge, photo background (img/hero.jpg) with a jaali pattern over it */}
        <section className="cat-hero">
          <div className="cat-hero__in">
            <p className="cat-hero__eyebrow">Browse · Download · Share</p>
            <h1 className="cat-hero__title">Publishing Catalogues</h1>
            <p className="cat-hero__hi" lang="hi">प्रकाशन सूचियाँ</p>
            <p className="cat-hero__sub">Official Rajkamal Prakashan Samuh catalogues — complete subject lists, new releases, textbooks and award-winning titles — to read online or download as PDF.</p>
            <ul className="cat-hero__facts"><li><b>5</b> catalogues</li><li>PDF · free to download</li><li>Updated <b>July 2026</b></li></ul>
          </div>
        </section>
        <div className="hp-wrap">
          <div className="cat-grid" id="catGrid">
            <article className="cat-card">
              <a className="cat-card__cover" href="https://images.rajkamalprakashan.com/catalogues/2026/07/12/0c8052da-c474-45ca-8a61-777f46405449-text-book-cataloge-10-07-2026.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open the Text Books Catalogue PDF">
                <img src="/catalogues/img/text-books.jpg" alt="Text Books Catalogue — front page" loading="lazy" width={496} height={700} /> <span className="cat-card__badge">PDF · July 2026</span>
              </a>
              <div className="cat-card__body">
                <h2 className="cat-card__title">Text Books Catalogue</h2>
                <p className="cat-card__hi" lang="hi">पाठ्यपुस्तक सूची</p>
                <p className="cat-card__meta">Complete university and college reference textbook catalogue. Includes syllabi titles for BA, MA, UGC-NET, and UPSC Hindi Literature examinations.</p>
                <div className="cat-card__actions">
                  <a className="cat-act cat-act--view" href="https://images.rajkamalprakashan.com/catalogues/2026/07/12/0c8052da-c474-45ca-8a61-777f46405449-text-book-cataloge-10-07-2026.pdf" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg><span>View</span></a> <a className="cat-act cat-act--dl" href="https://images.rajkamalprakashan.com/catalogues/2026/07/12/0c8052da-c474-45ca-8a61-777f46405449-text-book-cataloge-10-07-2026.pdf" download="text-book-catalogue-2026.pdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg><span>Download</span></a> <button type="button" className="cat-act cat-act--share" data-share-title="Text Books Catalogue — Rajkamal Prakashan Samuh" data-share-url="https://images.rajkamalprakashan.com/catalogues/2026/07/12/0c8052da-c474-45ca-8a61-777f46405449-text-book-cataloge-10-07-2026.pdf" aria-label="Share the Text Books Catalogue" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
                </div>
              </div>
            </article>
            <article className="cat-card">
              <a className="cat-card__cover" href="https://images.rajkamalprakashan.com/catalogues/2026/07/03/66270e8b-2852-4bcc-9135-e0715dd73afa-cover-catalogue-12-06-2026-new-2-compressed.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open the New Release Catalogue PDF">
                <img src="/catalogues/img/new-release.jpg" alt="New Release Catalogue — front page" loading="lazy" width={491} height={700} /> <span className="cat-card__badge">PDF · June 2026</span>
              </a>
              <div className="cat-card__body">
                <h2 className="cat-card__title">New Release Catalogue</h2>
                <p className="cat-card__hi" lang="hi">नवीन प्रकाशन सूची</p>
                <p className="cat-card__meta">Showcasing the latest releases, cover art, author biographies, and synopsis of recent publications across Rajkamal, Radhakrishna, and Sarthak.</p>
                <div className="cat-card__actions">
                  <a className="cat-act cat-act--view" href="https://images.rajkamalprakashan.com/catalogues/2026/07/03/66270e8b-2852-4bcc-9135-e0715dd73afa-cover-catalogue-12-06-2026-new-2-compressed.pdf" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg><span>View</span></a> <a className="cat-act cat-act--dl" href="https://images.rajkamalprakashan.com/catalogues/2026/07/03/66270e8b-2852-4bcc-9135-e0715dd73afa-cover-catalogue-12-06-2026-new-2-compressed.pdf" download="new-release-catalogue-2026.pdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg><span>Download</span></a> <button type="button" className="cat-act cat-act--share" data-share-title="New Release Catalogue — Rajkamal Prakashan Samuh" data-share-url="https://images.rajkamalprakashan.com/catalogues/2026/07/03/66270e8b-2852-4bcc-9135-e0715dd73afa-cover-catalogue-12-06-2026-new-2-compressed.pdf" aria-label="Share the New Release Catalogue" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
                </div>
              </div>
            </article>
            <article className="cat-card">
              <a className="cat-card__cover" href="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a0a7ffdf-a458-4e1b-8d63-12a43a0c66e2-rajkamal-samooh-suchi-01-06-2026.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open the Hardbound Catalogue PDF">
                <img src="/catalogues/img/hardbound.jpg" alt="Hardbound Catalogue — front page" loading="lazy" width={500} height={650} /> <span className="cat-card__badge">PDF · June 2026</span>
              </a>
              <div className="cat-card__body">
                <h2 className="cat-card__title">Hardbound Catalogue</h2>
                <p className="cat-card__hi" lang="hi">राजकमल समूह हार्डबाउंड सूची</p>
                <p className="cat-card__meta">Comprehensive library hardbound bibliography. Includes multi-volume author Rachanawalis, encyclopedias, dictionaries, and collector’s editions.</p>
                <div className="cat-card__actions">
                  <a className="cat-act cat-act--view" href="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a0a7ffdf-a458-4e1b-8d63-12a43a0c66e2-rajkamal-samooh-suchi-01-06-2026.pdf" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg><span>View</span></a> <a className="cat-act cat-act--dl" href="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a0a7ffdf-a458-4e1b-8d63-12a43a0c66e2-rajkamal-samooh-suchi-01-06-2026.pdf" download="hardbound-catalogue-2026.pdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg><span>Download</span></a> <button type="button" className="cat-act cat-act--share" data-share-title="Hardbound Catalogue — Rajkamal Prakashan Samuh" data-share-url="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a0a7ffdf-a458-4e1b-8d63-12a43a0c66e2-rajkamal-samooh-suchi-01-06-2026.pdf" aria-label="Share the Hardbound Catalogue" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
                </div>
              </div>
            </article>
            <article className="cat-card">
              <a className="cat-card__cover" href="https://images.rajkamalprakashan.com/catalogues/2026/05/19/e125f86a-1343-4464-8df4-02b961e439f3-rajkamalsamauh.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open the Awarded Books PDF">
                <img src="/catalogues/img/awarded.jpg" alt="Awarded Books — front page" loading="lazy" width={500} height={628} /> <span className="cat-card__badge">PDF · May 2026</span>
              </a>
              <div className="cat-card__body">
                <h2 className="cat-card__title">Awarded Books</h2>
                <p className="cat-card__hi" lang="hi">पुरस्कृत पुस्तकें सूची</p>
                <p className="cat-card__meta">Curated catalogue of Rajkamal Prakashan titles recognized with prestigious honours: Sahitya Akademi Awards, Jnanpith, Vyas Samman, and Hindi Sansthan medals.</p>
                <div className="cat-card__actions">
                  <a className="cat-act cat-act--view" href="https://images.rajkamalprakashan.com/catalogues/2026/05/19/e125f86a-1343-4464-8df4-02b961e439f3-rajkamalsamauh.pdf" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg><span>View</span></a> <a className="cat-act cat-act--dl" href="https://images.rajkamalprakashan.com/catalogues/2026/05/19/e125f86a-1343-4464-8df4-02b961e439f3-rajkamalsamauh.pdf" download="awarded-books-catalogue-2026.pdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg><span>Download</span></a> <button type="button" className="cat-act cat-act--share" data-share-title="Awarded Books — Rajkamal Prakashan Samuh" data-share-url="https://images.rajkamalprakashan.com/catalogues/2026/05/19/e125f86a-1343-4464-8df4-02b961e439f3-rajkamalsamauh.pdf" aria-label="Share the Awarded Books" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
                </div>
              </div>
            </article>
            <article className="cat-card">
              <a className="cat-card__cover" href="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a82d8e2c-6521-4bd2-9ede-4b8c1b3fb8e1-pb-rajkamal-samooh-suchi-27-04-2026-new.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open the Paperback Catalogue PDF">
                <img src="/catalogues/img/paperback.jpg" alt="Paperback Catalogue — front page" loading="lazy" width={500} height={632} /> <span className="cat-card__badge">PDF · April 2026</span>
              </a>
              <div className="cat-card__body">
                <h2 className="cat-card__title">Paperback Catalogue</h2>
                <p className="cat-card__hi" lang="hi">राजकमल समूह पेपरबैक सूची</p>
                <p className="cat-card__meta">Our complete mass-market paperback catalogue, including affordable editions of classical fiction, contemporary novellas, theatre plays, and travelogues.</p>
                <div className="cat-card__actions">
                  <a className="cat-act cat-act--view" href="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a82d8e2c-6521-4bd2-9ede-4b8c1b3fb8e1-pb-rajkamal-samooh-suchi-27-04-2026-new.pdf" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg><span>View</span></a> <a className="cat-act cat-act--dl" href="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a82d8e2c-6521-4bd2-9ede-4b8c1b3fb8e1-pb-rajkamal-samooh-suchi-27-04-2026-new.pdf" download="paperback-catalogue-2026.pdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg><span>Download</span></a> <button type="button" className="cat-act cat-act--share" data-share-title="Paperback Catalogue — Rajkamal Prakashan Samuh" data-share-url="https://images.rajkamalprakashan.com/catalogues/2026/06/09/a82d8e2c-6521-4bd2-9ede-4b8c1b3fb8e1-pb-rajkamal-samooh-suchi-27-04-2026-new.pdf" aria-label="Share the Paperback Catalogue" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
                </div>
              </div>
            </article>
            {/* placeholder: there is no E-Book catalogue PDF yet — it completes the 3 × 2 grid and points to the E-Books page */}
            <article className="cat-card cat-card--soon">
              <a className="cat-card__cover" href="/ebooks/" aria-label="Browse e-books">
                <span className="cat-dummy" aria-hidden="true">
                  <span className="cat-dummy__kicker">Rajkamal Prakashan Samuh</span> <span><span className="cat-dummy__title">E-Book<br />Catalogue</span><br /><span className="cat-dummy__hi" lang="hi">ई-बुक सूची</span></span> <span className="cat-dummy__foot"><svg viewBox="0 0 24 24"><rect x={5} y="2.5" width={14} height={19} rx="2.5" /><path d="M9 7h6M9 11h6M11 18h2" /></svg>Kindle · Google Play</span>
                </span> <span className="cat-card__badge cat-card__badge--soon">Coming soon</span>
              </a>
              <div className="cat-card__body">
                <h2 className="cat-card__title">E-Book Catalogue</h2>
                <p className="cat-card__hi" lang="hi">ई-बुक सूची</p>
                <p className="cat-card__meta">A complete list of our titles available as e-books on Kindle and Google Play Books. The PDF is on its way — meanwhile, browse the e-books on this site.</p>
                <div className="cat-card__actions">
                  <a className="cat-act cat-act--view" href="/ebooks/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg><span>Browse e-books</span></a> <a className="cat-act cat-act--dl" aria-disabled="true" tabIndex={-1} title="The PDF isn't available yet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg><span>Download</span></a> <button type="button" className="cat-act cat-act--share" data-share-title="E-Books — Rajkamal Prakashan Samuh" data-share-url="../ebooks/" aria-label="Share the E-Books page" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg></button>
                </div>
              </div>
            </article>
          </div>
          <p className="cat-note">Catalogues open as PDF from rajkamalprakashan.com.</p>
        </div>
      </main>
      <CatalogueShare />
    </>
  );
}

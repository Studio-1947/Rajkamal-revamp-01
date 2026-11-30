import type { Metadata } from "next";
import { PageStyles } from "@/components/site/SiteDocument";
import { FormCard } from "@/components/content/behaviours";

/* Ported from the static public/work-with-us/index.html. */

export const metadata: Metadata = { title: "Work With Us" };

export default function WorkWithUsPage() {
  return (
    <>
      <PageStyles hrefs={["/forms/forms.css?v=2"]} />
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>Work With Us</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">Careers &amp; Opportunities • राजकमल प्रकाशन समूह के साथ जुड़ें</p>
            <h1 className="cnt-hero__title">Working With Us / राजकमल प्रकाशन समूह के साथ जुड़ें</h1>
            <p className="cnt-hero__sub">We are always eager to connect with passionate editors, copy-editors, Devanagari typographers, translators, designers, and literary interns.</p>
          </section>
          <div className="fm-grid">
            <aside className="fm-side">
              <div className="fm-card">
                <h3>Who we look for</h3>
                <p>People who read deeply, care about language, and want to make beautiful books — across editorial, design, production, translation, and outreach.</p>
              </div>
              <div className="fm-card">
                <h3>How it works</h3>
                <p>Every application reaches our HR and editorial leads directly. Shortlisted candidates hear from us by email, usually within 3 weeks.</p>
                <p>No opening that fits? Apply anyway — we keep good profiles on file.</p>
              </div>
            </aside>
            <div className="fm-formcard" id="fmCard">
              <form className="fm-form" id="fmForm" data-fm="work-with-us" noValidate>
                <h3 className="fm-sect">आवेदन विवरण / Application details</h3>
                <div className="fm-row">
                  <div className="fm-field">
                    <label htmlFor="w-name">Full name <i>*</i></label> <input type="text" id="w-name" name="name" autoComplete="name" placeholder="Your name" required /> <span className="fm-err">Please enter your name.</span>
                  </div>
                  <div className="fm-field">
                    <label htmlFor="w-phone">Phone <i>*</i></label> <input type="tel" id="w-phone" name="phone" autoComplete="tel" placeholder="10-digit mobile number" required /> <span className="fm-err">Please enter a valid 10-digit mobile number.</span>
                  </div>
                </div>
                <div className="fm-row">
                  <div className="fm-field">
                    <label htmlFor="w-email">Email <i>*</i></label> <input type="email" id="w-email" name="email" autoComplete="email" placeholder="you@example.com" required /> <span className="fm-err">Please enter a valid email address.</span>
                  </div>
                  <div className="fm-field">
                    <label htmlFor="w-city">City</label> <input type="text" id="w-city" name="city" placeholder="e.g. New Delhi" />
                  </div>
                </div>
                <div className="fm-row">
                  <div className="fm-field">
                    <label htmlFor="w-role">Role you are applying for <i>*</i></label> <select id="w-role" name="role" required>
                      <option value="">Choose a role…</option>
                      <option>Editor / सहायक संपादक</option>
                      <option>Copy-editor / प्रति-संपादक</option>
                      <option>Proofreader / प्रूफ़-पाठक</option>
                      <option>Devanagari typographer / देवनागरी टाइपोग्राफ़र</option>
                      <option>Translator / अनुवादक</option>
                      <option>Book designer / आवरण-डिज़ाइनर</option>
                      <option>Marketing &amp; sales / विपणन-विक्रय</option>
                      <option>Internship / इंटर्नशिप</option>
                      <option>Other / अन्य</option>
                    </select> <span className="fm-err">Please choose a role.</span>
                  </div>
                  <div className="fm-field">
                    <label htmlFor="w-exp">Experience</label> <select id="w-exp" name="experience">
                      <option>Student / fresher</option>
                      <option>0–2 years</option>
                      <option>2–5 years</option>
                      <option>5–10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>
                </div>
                <div className="fm-field">
                  <label htmlFor="w-link">Portfolio / LinkedIn / CV link <i>(optional)</i></label> <input type="url" id="w-link" name="portfolio" placeholder="https://…" />
                </div>
                <div className="fm-field">
                  <label htmlFor="w-msg">Why would you like to join us? <i>*</i></label> <textarea id="w-msg" name="message" rows={5} placeholder="Tell us a little about yourself and your work…" required defaultValue={""} /> <span className="fm-err">Please write a short note.</span>
                </div>
                <p className="fm-note">Fields marked <i>*</i> are required.</p>
                <button type="submit" className="cnt-btn cnt-btn--primary">Send application</button>
              </form>
              <div className="fm-done">
                <div className="fm-tick">✓</div>
                <h3>Application sent — धन्यवाद!</h3>
                <p>Thank you for your interest in working with us. Our team will review your application and contact you by email if there is a match.</p>
                <button type="button" className="cnt-btn cnt-btn--ghost" data-fm-again>Send another application</button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FormCard />
    </>
  );
}

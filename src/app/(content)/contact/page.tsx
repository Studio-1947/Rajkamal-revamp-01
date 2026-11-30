import type { Metadata } from "next";
import { PageStyles } from "@/components/site/SiteDocument";
import { FormCard } from "@/components/content/behaviours";

/* Ported from the static public/contact/index.html. */

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageStyles hrefs={["/forms/forms.css?v=2"]} />
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>Contact Us</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">We'd Love To Hear From You • हमसे संपर्क करें</p>
            <h1 className="cnt-hero__title">Contact Us / हमसे संपर्क करें</h1>
            <p className="cnt-hero__sub">Questions about an order, a book, rights, or anything else — write to us and the Rajkamal Prakashan Samuh team will get back to you.</p>
          </section>
          <div className="fm-grid">
            <aside className="fm-side">
              <div className="fm-card">
                <h3><svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V5l8-3 8 3v16" /><path d="M2 21h20" /><path d="M9 9h2M13 9h2M9 13h2M13 13h2" /></svg>Head Office</h3>
                <p>Rajkamal Prakashan Pvt. Ltd.<br />1-B Netaji Subhash Marg, Daryaganj,<br />New Delhi — 110002</p>
                <p><a href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan%2C+1-B+Netaji+Subhash+Marg%2C+Daryaganj%2C+New+Delhi+110002" target="_blank" rel="noopener noreferrer">View on Google Maps →</a></p>
              </div>
              <div className="fm-card">
                <h3><svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9z" /></svg>Call or WhatsApp</h3>
                <p>011 4263 8228<br />+91 98102 81912</p>
                <p>Monday – Saturday, 10:00 am – 6:00 pm</p>
              </div>
              <div className="fm-card">
                <h3><svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={2} y={4} width={20} height={16} rx={2} /><path d="m22 7-10 6L2 7" /></svg>Email</h3>
                <p><a href="mailto:info@rajkamalprakashan.com">info@rajkamalprakashan.com</a></p>
                <p>We usually reply within 2 working days.</p>
              </div>
              <div className="fm-card" id="offices">
                <h3><svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21z" /><circle cx={12} cy="9.500" r="2.500" /></svg>Branch offices</h3>
                <p className="fm-offices"><a href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Patna" target="_blank" rel="noopener noreferrer"><b>Patna</b><span>View on Google Maps →</span></a><a href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Prayagraj" target="_blank" rel="noopener noreferrer"><b>Prayagraj</b><span>View on Google Maps →</span></a><a href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Mumbai" target="_blank" rel="noopener noreferrer"><b>Mumbai</b><span>View on Google Maps →</span></a></p>
              </div>
              <div className="fm-card" id="follow">
                <h3><svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><path d="m8.600 10.600 6.800-3.200M8.600 13.400l6.800 3.200" /></svg>Follow us</h3>
                <p className="fm-social"><b>Rajkamal Prakashan</b><span><a href="https://www.youtube.com/@RajkamalBooks" target="_blank" rel="noopener noreferrer">YouTube</a> · <a href="https://www.instagram.com/rajkamalbooks" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://www.facebook.com/RajkamalPrakashanSamooh" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="https://x.com/RajkamalBooks" target="_blank" rel="noopener noreferrer">X</a> · <a href="https://in.linkedin.com/company/rajkamalbooks" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="https://www.threads.com/@rajkamalbooks" target="_blank" rel="noopener noreferrer">Threads</a></span></p>
                <p className="fm-social"><b>Radhakrishna Prakashan</b><span><a href="https://www.instagram.com/radhakrishnaprakashan" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://www.facebook.com/RadhakrishnaPrakashan" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="https://x.com/RadhakrishnaPub" target="_blank" rel="noopener noreferrer">X</a></span></p>
                <p className="fm-social"><b>Lokbharti Prakashan</b><span><a href="https://www.instagram.com/lokbhartiprakashan" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://www.facebook.com/LokbhartiBooks" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="https://x.com/LokbhartiBooks" target="_blank" rel="noopener noreferrer">X</a></span></p>
                <p className="fm-social"><b>Rajkamal Urdu</b><span><a href="https://www.instagram.com/rajkamalurdu" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://www.facebook.com/rajkamalurdu" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="https://x.com/RajkamalUrdu" target="_blank" rel="noopener noreferrer">X</a></span></p>
              </div>
            </aside>
            <div className="fm-formcard" id="fmCard">
              <form className="fm-form" id="fmForm" data-fm="contact" noValidate>
                <div className="fm-row">
                  <div className="fm-field">
                    <label htmlFor="c-name">Your name <i>*</i></label> <input type="text" id="c-name" name="name" autoComplete="name" placeholder="e.g. Ashok Kumar" required /> <span className="fm-err">Please enter your name.</span>
                  </div>
                  <div className="fm-field">
                    <label htmlFor="c-phone">Phone <i>*</i></label> <input type="tel" id="c-phone" name="phone" autoComplete="tel" placeholder="10-digit mobile number" required /> <span className="fm-err">Please enter a valid 10-digit mobile number.</span>
                  </div>
                </div>
                <div className="fm-row">
                  <div className="fm-field">
                    <label htmlFor="c-email">Email <i>*</i></label> <input type="email" id="c-email" name="email" autoComplete="email" placeholder="you@example.com" required /> <span className="fm-err">Please enter a valid email address.</span>
                  </div>
                  <div className="fm-field">
                    <label htmlFor="c-topic">This is about</label> <select id="c-topic" name="topic">
                      <option>Order / delivery help</option>
                      <option>A book enquiry</option>
                      <option>Rights &amp; permissions</option>
                      <option>Press &amp; media</option>
                      <option>Something else</option>
                    </select>
                  </div>
                </div>
                <div className="fm-field">
                  <label htmlFor="c-msg">Message <i>*</i></label> <textarea id="c-msg" name="message" rows={6} placeholder="How can we help?" required defaultValue={""} /> <span className="fm-err">Please write a short message.</span>
                </div>
                <button type="submit" className="cnt-btn cnt-btn--primary">Send message</button>
              </form>
              <div className="fm-done">
                <div className="fm-tick">✓</div>
                <h3>Message sent — धन्यवाद!</h3>
                <p>Thank you for writing to us. Our team reads every message and will get back to you within 2 working days.</p>
                <button type="button" className="cnt-btn cnt-btn--ghost" data-fm-again>Send another message</button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FormCard />
    </>
  );
}

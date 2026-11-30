import type { Metadata } from "next";
import { PageStyles } from "@/components/site/SiteDocument";
import { FormCard } from "@/components/content/behaviours";

/* Ported from the static public/report-issue/index.html. */

export const metadata: Metadata = { title: "Report an Issue" };

export default function ReportIssuePage() {
  return (
    <>
      <PageStyles hrefs={["/forms/forms.css?v=2"]} />
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>Report an Issue</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">Report an Issue • समस्या दर्ज करें</p>
            <h1 className="cnt-hero__title">Report an Issue / Tell us what happened</h1>
            <p className="cnt-hero__sub">A damaged book, a missing parcel, a payment that didn't go through — tell us and we will make it right.</p>
          </section>
          <div className="fm-grid">
            <aside className="fm-side">
              <div className="fm-card">
                <h3>Order problems</h3>
                <p>If your question is about where your parcel is, check <a href="/track/">Track Your Order</a> first — it usually answers delivery questions instantly.</p>
              </div>
              <div className="fm-card">
                <h3>What to include</h3>
                <p>Your order ID (if you have one), what went wrong, and photos of a damaged book if possible — it helps us resolve things in one go.</p>
              </div>
              <div className="fm-card">
                <h3>Urgent?</h3>
                <p>Call us on 011 4263 8228 (Mon–Sat, 10 am – 6 pm) or email <a href="mailto:info@rajkamalprakashan.com">info@rajkamalprakashan.com</a>.</p>
              </div>
            </aside>
            <div className="fm-formcard" id="fmCard">
              <form className="fm-form" id="fmForm" data-fm="report-issue" noValidate>
                <div className="fm-row">
                  <div className="fm-field">
                    <label htmlFor="r-order">Order ID <i>(optional)</i></label> <input type="text" id="r-order" name="orderid" data-rule="code" placeholder="e.g. RKP1234567" />
                  </div>
                  <div className="fm-field">
                    <label htmlFor="r-type">What went wrong? <i>*</i></label> <select id="r-type" name="issuetype" required>
                      <option value="">Choose an issue…</option>
                      <option>Damaged book received</option>
                      <option>Wrong or missing item</option>
                      <option>Delivery is delayed</option>
                      <option>Payment deducted, order not placed</option>
                      <option>Refund not received</option>
                      <option>Problem on the website</option>
                      <option>Something else</option>
                    </select> <span className="fm-err">Please choose an issue type.</span>
                  </div>
                </div>
                <div className="fm-field">
                  <label htmlFor="r-desc">Describe the problem <i>*</i></label> <textarea id="r-desc" name="description" rows={5} placeholder="What happened, and when?" required defaultValue={""} /> <span className="fm-err">Please describe the problem.</span>
                </div>
                <div className="fm-row">
                  <div className="fm-field">
                    <label htmlFor="r-name">Your name <i>*</i></label> <input type="text" id="r-name" name="name" autoComplete="name" placeholder="Your name" required /> <span className="fm-err">Please enter your name.</span>
                  </div>
                  <div className="fm-field">
                    <label htmlFor="r-phone">Phone <i>*</i></label> <input type="tel" id="r-phone" name="phone" autoComplete="tel" placeholder="10-digit mobile number" required /> <span className="fm-err">Please enter a valid 10-digit mobile number.</span>
                  </div>
                </div>
                <div className="fm-field">
                  <label htmlFor="r-email">Email <i>*</i></label> <input type="email" id="r-email" name="email" autoComplete="email" placeholder="you@example.com" required /> <span className="fm-err">Please enter a valid email address.</span>
                </div>
                <p className="fm-note">Fields marked <i>*</i> are required.</p>
                <button type="submit" className="cnt-btn cnt-btn--primary">Submit report</button>
              </form>
              <div className="fm-done">
                <div className="fm-tick">✓</div>
                <h3>Report received — धन्यवाद!</h3>
                <p>Thank you for telling us. Our support team will look into this and reply within 1–2 working days. Your ticket number is shown in your account.</p>
                <button type="button" className="cnt-btn cnt-btn--ghost" data-fm-again>Report another issue</button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FormCard />
    </>
  );
}

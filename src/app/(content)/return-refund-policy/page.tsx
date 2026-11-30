import type { Metadata } from "next";
import { PageStyles } from "@/components/site/SiteDocument";
import { PolicyBehaviour, StripScript } from "@/components/content/behaviours";

/* Ported from the static public/return-refund-policy/index.html. */

export const metadata: Metadata = { title: "Return & Refund Policy" };

export default function ReturnRefundPolicyPage() {
  return (
    <>
      <PageStyles hrefs={["/kt/policy.css?v=2"]} />
      <main className="hp-main cnt-main pl-main">
        <div className="hp-wrap">
          <div className="cnt-topbar"><nav className="pd-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Policies</span><span>/</span><b>Return &amp; Refund Policy</b></nav></div>
          <section className="cnt-hero"><p className="cnt-hero__eyebrow">Our Policies • हमारी नीतियाँ</p><h1 className="cnt-hero__title">Return &amp; Refund Policy</h1><p className="cnt-hero__sub">When you can return an order, how to raise a request, and how refunds work.</p></section>
          <div className="cnt-grid"><aside className="cnt-side pl-side"><p className="cnt-side__title">Our Policies</p><ul className="cnt-side__nav"><li><a className="cnt-side__link" href="/privacy-policy/">Privacy Policy</a></li><li><a className="cnt-side__link" href="/privacy-cookies-policy/">Privacy &amp; Cookies</a></li><li><a className="cnt-side__link" href="/terms-and-conditions/">Terms &amp; Conditions</a></li><li><a className="cnt-side__link" href="/shipping-policy/">Shipping Policy</a></li><li><a className="cnt-side__link is-active" href="/return-refund-policy/" aria-current="page">Return &amp; Refund</a></li></ul><p className="cnt-side__title pl-side__toc">On This Page</p><ul className="cnt-side__nav pl-toc"><li><a className="cnt-side__link" href="#return-eligibility">Return Eligibility</a></li><li><a className="cnt-side__link" href="#how-to-raise-a-request">How to Raise a Request</a></li><li><a className="cnt-side__link" href="#refund-process">Refund Process</a></li></ul></aside><div className="cnt-content"><section className="cnt-section pl-sec" id="return-eligibility"><div className="cnt-card cnt-prose"><h2 className="pl-h"><span>1</span>Return Eligibility</h2><p>Request a return within <b>48 Hours (2 Days)</b> of receiving your order.</p><ul><li>Wrong item received</li><li>Damaged or defective item received</li><li>Missing item in the package</li></ul></div></section><section className="cnt-section pl-sec" id="how-to-raise-a-request"><div className="cnt-card cnt-prose"><h2 className="pl-h"><span>2</span>How to Raise a Request</h2><p>To help us process your return request quickly, please share clear photographs of:</p><ul><li>The product received</li><li>The outer packaging</li><li>Damaged portion (if any)</li></ul><p>Submit your return request through our <a href="/report-issue/">Help Desk</a> by clicking on the "Raise a Request" options on our website.</p><p>Or email photographs directly to: <a href="mailto:online@rajkamalprakashan.com">online@rajkamalprakashan.com</a></p><p>Our support team will review and assist you at the earliest.</p></div></section><section className="cnt-section pl-sec" id="refund-process"><div className="cnt-card cnt-prose"><h2 className="pl-h"><span>3</span>Refund Process</h2><p>Once your return request is approved:</p><ul><li>Refund will be credited to the original payment method used while placing the order.</li><li>Applicable shipping charges, if any, may be deducted from the refund amount.</li><li>If any Reward Points were used while placing the order, those Reward Points will be credited back to your account.</li><li>Refunded Reward Points can be reused for future purchases on our website.</li><li>Refund processing timelines may vary depending on the payment method and banking partner.</li></ul></div></section><section className="pl-help"><p>Still have a question?</p><a className="cnt-btn cnt-btn--primary" href="/contact/">Contact us</a><a className="cnt-btn cnt-btn--ghost" href="/faq/">Read the FAQ</a></section></div></div>
        </div>
      </main>
      <StripScript />
      <PolicyBehaviour />
    </>
  );
}

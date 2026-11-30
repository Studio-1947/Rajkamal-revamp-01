import { FormRules } from "./forms/FormRules";
import { FooterLetters } from "./letters/FooterLetters";
import { FooterMore } from "./nav/FooterMore";

/* Site footer. Server markup that React never re-renders. The phones' "Show more" button (./nav/FooterMore) and the
   Hindi letters orbiting the cursor (./letters/FooterLetters, its last child) are React; the scroll-to-top button is
   wired in <SiteChrome />. Every page has this footer, so it also mounts the site-wide input rules (./forms). */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-ripple" aria-hidden="true"><span /><span /><span /><i /></div>
      <div className="trust-strip">
        <div className="newsletter-trust-row">
          <div className="trust-inner">
            <div className="trust-item">
              <span className="trust-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M24 12c-4-3-10-4-17-3v26c7-1 13 0 17 3 4-3 10-4 17-3V9c-7-1-13 0-17 3z" /><path d="M24 12v26" /></svg></span>
              <div className="trust-text">
                <strong>GENUINE BOOKS</strong>
                <p>100% Authentic Publications<br />Trusted for 75+ Years</p>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M24 6 9 11.5v11c0 9.5 6.3 16.5 15 19.5 8.7-3 15-10 15-19.5v-11z" /></svg></span>
              <div className="trust-text">
                <strong>SECURE PAYMENTS</strong>
                <p>Safe, Trusted &amp;<br />Encrypted Transactions</p>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 13h24v20H4z" /><path d="M28 19h8l7 7v7H28z" /><circle cx={12} cy={36} r="3.5" fill="#3a0b0f" /><circle cx={35} cy={36} r="3.5" fill="#3a0b0f" /></svg></span>
              <div className="trust-text">
                <strong>FAST DISPATCH</strong>
                <p>Quick Processing &amp;<br />On-Time Delivery</p>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 28v-4a15 15 0 0 1 30 0v4" /><rect x={6} y={26} width={7} height={12} rx="2.5" /><rect x={35} y={26} width={7} height={12} rx="2.5" /><path d="M39 38c0 4-4 5-9 5" /></svg></span>
              <div className="trust-text">
                <strong>RETURNS &amp; SUPPORT</strong>
                <p>Hassle-Free Returns,<br />Help Always at Hand</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-main">
        <div className="footer-inner">
          <div className="footer-brand">
            <img className="footer-mark" src="/kt/assets/logo/rkp-logo-text-only-white.svg" alt="Rajkamal Prakashan Samuh" />
            <ul className="footer-contact-list">
              <li><span className="fc-icon">✉️</span> <a href="mailto:info@rajkamalprakashan.com">info@rajkamalprakashan.com</a></li>
              <li><span className="fc-icon">📞</span> <span><a href="tel:+911142638228">011 4263 8228</a><br /><a href="tel:+919810281912">+91 98102 81912</a></span></li>
            </ul>
            <p className="footer-copy">© 2026 राजकमल प्रकाशन प्राइवेट लिमिटेड.</p>
            <p className="footer-credit">Designed by <a href="https://1947.io" target="_blank" rel="noopener">Studio 1947</a></p>
          </div>
          <div className="footer-connect">
            <h4>Connect With Us</h4>
            <div className="connect-group">
              <h5>Rajkamal Prakashan</h5>
              <div className="social-row">
                <a href="https://www.youtube.com/@RajkamalBooks" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Prakashan on YouTube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800z" /><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.instagram.com/rajkamalbooks" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Prakashan on Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width={17} height={17} rx={5} /><circle cx={12} cy={12} r={4} /><circle cx={17} cy={7} r="1.100" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.facebook.com/RajkamalPrakashanSamooh" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Prakashan on Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 21v-7h2.500l.5-3H14V9.200c0-1 .4-1.700 1.800-1.700H17V4.800c-.5-.1-1.400-.2-2.300-.2-2.300 0-3.700 1.400-3.700 3.900V11H8.500v3H11v7z" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://x.com/RajkamalBooks" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Prakashan on X"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.500 4.500 19.500 19.500M19.500 4.500 4.500 19.500" /></svg></a>
                <a href="https://in.linkedin.com/company/rajkamalbooks" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Prakashan on LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width={17} height={17} rx={3} /><path d="M8 10.500V17M8 7.400v.1M12 17v-3.700c0-1.600 1-2.600 2.300-2.600S16.500 11.700 16.500 13.300V17M12 10.500V17" /></svg></a>
                <a href="https://www.threads.com/@rajkamalbooks" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Prakashan on Threads"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16.500 11.300c-.3-2.700-1.800-4.300-4.300-4.300-2.900 0-4.700 2-4.700 5.200 0 3.300 1.800 5.300 4.800 5.300 2.400 0 4-1.300 4-3.200 0-1.800-1.400-2.900-3.600-2.900-1.800 0-3 .8-3 2" /></svg></a>
              </div>
            </div>
            <div className="connect-group">
              <h5>Radhakrishna Prakashan</h5>
              <div className="social-row">
                <a href="https://www.instagram.com/radhakrishnaprakashan" target="_blank" rel="noopener noreferrer" aria-label="Radhakrishna Prakashan on Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width={17} height={17} rx={5} /><circle cx={12} cy={12} r={4} /><circle cx={17} cy={7} r="1.100" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.facebook.com/RadhakrishnaPrakashan" target="_blank" rel="noopener noreferrer" aria-label="Radhakrishna Prakashan on Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 21v-7h2.500l.5-3H14V9.200c0-1 .4-1.700 1.800-1.700H17V4.800c-.5-.1-1.400-.2-2.300-.2-2.300 0-3.700 1.400-3.700 3.900V11H8.500v3H11v7z" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://x.com/RadhakrishnaPub" target="_blank" rel="noopener noreferrer" aria-label="Radhakrishna Prakashan on X"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.500 4.500 19.500 19.500M19.500 4.500 4.500 19.500" /></svg></a>
              </div>
            </div>
            <div className="connect-group">
              <h5>Lokbharti Prakashan</h5>
              <div className="social-row">
                <a href="https://www.instagram.com/lokbhartiprakashan" target="_blank" rel="noopener noreferrer" aria-label="Lokbharti Prakashan on Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width={17} height={17} rx={5} /><circle cx={12} cy={12} r={4} /><circle cx={17} cy={7} r="1.100" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.facebook.com/LokbhartiBooks" target="_blank" rel="noopener noreferrer" aria-label="Lokbharti Prakashan on Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 21v-7h2.500l.5-3H14V9.200c0-1 .4-1.700 1.800-1.700H17V4.800c-.5-.1-1.400-.2-2.300-.2-2.300 0-3.700 1.400-3.700 3.900V11H8.500v3H11v7z" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://x.com/LokbhartiBooks" target="_blank" rel="noopener noreferrer" aria-label="Lokbharti Prakashan on X"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.500 4.500 19.500 19.500M19.500 4.500 4.500 19.500" /></svg></a>
              </div>
            </div>
            <div className="connect-group">
              <h5>Rajkamal Urdu</h5>
              <div className="social-row">
                <a href="https://www.instagram.com/rajkamalurdu" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Urdu on Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width={17} height={17} rx={5} /><circle cx={12} cy={12} r={4} /><circle cx={17} cy={7} r="1.100" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.facebook.com/rajkamalurdu" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Urdu on Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 21v-7h2.500l.5-3H14V9.200c0-1 .4-1.700 1.800-1.700H17V4.800c-.5-.1-1.400-.2-2.300-.2-2.300 0-3.700 1.400-3.700 3.900V11H8.500v3H11v7z" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://x.com/RajkamalUrdu" target="_blank" rel="noopener noreferrer" aria-label="Rajkamal Urdu on X"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.500 4.500 19.500 19.500M19.500 4.500 4.500 19.500" /></svg></a>
              </div>
            </div>
          </div>
          <FooterMore />
          <div className="footer-stack">
            <div>
              <h4>About Us</h4>
              <ul>
                <li><a href="/about/">The Legacy</a></li>
                <li><a href="/newsletter/">Newsletter</a></li>
                <li><a href="/faq/">FAQ&apos;s</a></li>
              </ul>
            </div>
            <div className="footer-subgroup">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="/work-with-us/">Work With Us</a></li>
                <li><a href="/publish-with-us/">Publish With Us</a></li>
                <li><a href="/publishing-guidelines/">Publishing Guidelines</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-stack">
            <div>
              <h4>Support</h4>
              <ul>
                <li><a href="/track/">Track Your Order</a></li>
                <li><a href="/return-refund-policy/">Return &amp; Exchange</a></li>
                <li><a href="/report-issue/">Report an Issue</a></li>
              </ul>
            </div>
            <div className="footer-subgroup">
              <h4>Important</h4>
              <ul>
                <li><a href="/privacy-cookies-policy/">Privacy &amp; Cookies Policy</a></li>
                <li><a href="/shipping-policy/">Shipping Policy</a></li>
                <li><a href="/terms-and-conditions/">T&amp;C</a></li>
                <li><a href="/privacy-cookies-policy/#cookie-settings">Cookie Settings</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-divider" aria-hidden="true" />
        <div className="footer-offices">
          <div className="office-box">
            <span className="office-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 42V12l14-6 14 6v30" /><path d="M4 42h40" /><path d="M17 18h4M27 18h4M17 25h4M27 25h4M17 32h4M27 32h4" /><path d="M21 42v-6h6v6" /></svg></span>
            <div className="office-text">
              <span className="office-kind">Head Quarter</span>
              <strong>New Delhi</strong>
              <div className="office-foot"><a className="office-map" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan%2C+1-B+Netaji+Subhash+Marg%2C+Daryaganj%2C+New+Delhi+110002" target="_blank" rel="noopener noreferrer">View on<br />Google Maps</a><a className="office-go" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan%2C+1-B+Netaji+Subhash+Marg%2C+Daryaganj%2C+New+Delhi+110002" target="_blank" rel="noopener noreferrer" aria-label="View Head Quarter"><i>→</i></a></div>
            </div>
          </div>
          <div className="office-group">
            <div className="office-box">
              <span className="office-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 42h36" /><path d="M11 42V32c0-8 6-14 13-14s13 6 13 14v10" /><path d="M24 18v-6" /><circle cx={24} cy="9.5" r="2.5" /><path d="M17 42v-6M31 42v-6" /></svg></span>
              <div className="office-text">
                <span className="office-kind">Branch Office</span>
                <strong>Patna</strong>
                <div className="office-foot"><a className="office-map" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Patna" target="_blank" rel="noopener noreferrer">View on<br />Google Maps</a><a className="office-go" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Patna" target="_blank" rel="noopener noreferrer" aria-label="View Patna branch"><i>→</i></a></div>
              </div>
            </div>
            <div className="office-box">
              <span className="office-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 42h40" /><path d="M8 42V22h32v20" /><path d="M8 22l3-5h26l3 5" /><path d="M14 17v-5M24 17v-8M34 17v-5" /><path d="M19 42V32a5 5 0 0 1 10 0v10" /></svg></span>
              <div className="office-text">
                <span className="office-kind">Branch Office</span>
                <strong>Prayagraj</strong>
                <div className="office-foot"><a className="office-map" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Prayagraj" target="_blank" rel="noopener noreferrer">View on<br />Google Maps</a><a className="office-go" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Prayagraj" target="_blank" rel="noopener noreferrer" aria-label="View Prayagraj branch"><i>→</i></a></div>
              </div>
            </div>
            <div className="office-box">
              <span className="office-icon"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 42h40" /><path d="M9 42V24h30v18" /><path d="M9 24c0-8 6-14 15-14s15 6 15 14" /><path d="M24 10V5" /><path d="M18 42V32a6 6 0 0 1 12 0v10" /></svg></span>
              <div className="office-text">
                <span className="office-kind">Branch Office</span>
                <strong>Mumbai</strong>
                <div className="office-foot"><a className="office-map" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Mumbai" target="_blank" rel="noopener noreferrer">View on<br />Google Maps</a><a className="office-go" href="https://www.google.com/maps/search/?api=1&query=Rajkamal+Prakashan+Mumbai" target="_blank" rel="noopener noreferrer" aria-label="View Mumbai branch"><i>→</i></a></div>
              </div>
            </div>
          </div>
          <div className="newsletter-left office-news">
            <div className="newsletter-copy">
              <h3>Get newsletter offers and news</h3>
              <p>नवीनतम पुस्तकों और ऑफर्स की जानकारी पाएं</p>
            </div>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <p className="footer-copy footer-copy--end">© 2026 राजकमल प्रकाशन प्राइवेट लिमिटेड.</p>
        <div className="footer-inner footer-credit-wrap">
          <p className="footer-credit">Designed by <a href="https://1947.io" target="_blank" rel="noopener">Studio 1947</a></p>
        </div>
        <button className="scroll-top" aria-label="Scroll to top"><i>→</i></button>
      </div>
      <FooterLetters />
      <FormRules />
    </footer>
  );
}

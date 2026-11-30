import type { Metadata } from "next";
import { FaqBehaviour, StripScript } from "@/components/content/behaviours";

/* Ported from the static public/faq/index.html. */

export const metadata: Metadata = { title: "Frequently Asked Questions" };

export default function FaqPage() {
  return (
    <>
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>FAQ</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">Help Center • सहायता केंद्र</p>
            <h1 className="cnt-hero__title">Frequently Asked Questions / अक्सर पूछे जाने वाले प्रश्न</h1>
            <p className="cnt-hero__sub">Find quick answers to common queries regarding ordering books, payments, real-time shipment tracking, international delivery, and author submissions.</p>
          </section>
          {/* Search filter */}
          <div className="cnt-search-bar" role="search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={11} cy={11} r={7} /><path d="m21 21-4.3-4.3" /></svg> <input type="search" id="faqSearch" placeholder="Search questions (e.g. tracking, payment, COD, delivery, return, manuscript)…" aria-label="Search FAQ" />
          </div>
          <div className="cnt-grid">
            <aside className="cnt-side">
              <p className="cnt-side__title">Categories</p>
              <ul className="cnt-side__nav" id="faqNav">
                <li><button type="button" className="cnt-side__link is-active" data-cat="all" style={{width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left'}}>All Questions</button></li>
                <li><button type="button" className="cnt-side__link" data-cat="orders" style={{width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left'}}>Orders &amp; Delivery</button></li>
                <li><button type="button" className="cnt-side__link" data-cat="returns" style={{width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left'}}>Returns &amp; Refunds</button></li>
                <li><button type="button" className="cnt-side__link" data-cat="books" style={{width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left'}}>Books &amp; Availability</button></li>
                <li><button type="button" className="cnt-side__link" data-cat="account" style={{width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left'}}>Account &amp; Support</button></li>
                <li><button type="button" className="cnt-side__link" data-cat="publishing" style={{width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left'}}>Publishing &amp; Manuscripts</button></li>
              </ul>
            </aside>
            <div className="cnt-content">
              <div className="cnt-accordions" id="faqList">
                {/* Item 1 */}
                <div className="cnt-acc-item" data-cat="orders">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>मैं राजकमल प्रकाशन समूह की वेबसाइट से किताबें कैसे खरीद सकता/सकती हूँ? / How do I buy books?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>हमारी वेबसाइट पर अपनी पसंदीदा किताबें खोजें, उन्हें <b>Add to Cart</b> करें और फिर <b>Checkout</b> पर जाकर अपना नाम, पता दर्ज कर आसानी से ऑर्डर पूरा करें।</p>
                    <p>You can browse books by author, genre, or collection, add them to your cart, and complete your purchase using our quick checkout process.</p>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="cnt-acc-item" data-cat="orders">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>भुगतान (Payment) के कौन-कौन से विकल्प उपलब्ध हैं? / What payment methods are supported?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>आप सुरक्षित रूप से सभी प्रमुख क्रेडिट कार्ड, डेबिट कार्ड, नेट बैंकिंग, UPI (Google Pay, PhonePe, Paytm) और समर्थित वॉलेट्स के ज़रिए भुगतान कर सकते हैं। चेकआउट के समय सभी उपलब्ध विकल्प प्रदर्शित होते हैं।</p>
                  </div>
                </div>
                {/* Item 3 */}
                <div className="cnt-acc-item" data-cat="orders">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>क्या कैश ऑन डिलीवरी (COD) की सुविधा उपलब्ध है? / Is Cash on Delivery available?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>कैश ऑन डिलीवरी (COD) की सुविधा डिलीवरी के लिए आपके द्वारा दिए गए पिनकोड और ऑर्डर वैल्यू पर निर्भर करती है। चेकआउट के समय यह विकल्प अपने आप स्क्रीन पर उपलब्ध हो जाता है।</p>
                  </div>
                </div>
                {/* Item 4 */}
                <div className="cnt-acc-item" data-cat="orders">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>मेरा ऑर्डर मुझे कितने दिनों में मिल जाएगा? / What is the delivery timeframe?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>आमतौर पर ऑर्डर आपके पते और उपलब्ध कूरियर सेवा के आधार पर <b>5 से 10 कार्य दिवसों (Business Days)</b> के भीतर डिलीवर कर दिया जाता है। मेट्रो शहरों में डिलीवरी प्रायः 3 से 5 दिनों में हो जाती है।</p>
                  </div>
                </div>
                {/* Item 5 */}
                <div className="cnt-acc-item" data-cat="orders">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>मैं अपने ऑर्डर को कैसे ट्रैक कर सकता/सकती हूँ? / How do I track my order?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>हमारी वेबसाइट पर लॉगिन करके आप <b>My Account &gt; Orders</b> में जाकर अपने ऑर्डर की रीयल-टाइम ट्रैकिंग कर सकते हैं। आप हमारे <a href="/track/" style={{color: 'var(--cnt-accent)', fontWeight: 600, textDecoration: 'underline'}}>Track Your Order</a> पेज पर जाकर AWB ट्रैकिंग नंबर डालकर भी स्थिति देख सकते हैं।</p>
                  </div>
                </div>
                {/* Item 6 */}
                <div className="cnt-acc-item" data-cat="orders">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>क्या आप अंतरराष्ट्रीय शिपिंग करते हैं? / Do you ship internationally?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>हाँ, हम चुनिंदा देशों में अंतरराष्ट्रीय शिपिंग की सुविधा देते हैं। देश के अनुसार शिपिंग शुल्क और डिलीवरी का समय अलग-अलग हो सकता है। इसके अलावा दुनिया के किसी भी हिस्से से आप amazon.com और stck.me के माध्यम से भी हमारी ई-बुक्स और प्रिंट पुस्तकें मंगा सकते हैं।</p>
                  </div>
                </div>
                {/* Item 7 */}
                <div className="cnt-acc-item" data-cat="returns">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>यदि पुस्तक क्षतिग्रस्त (Damaged) या गलत मिले तो क्या करें? / Damaged or wrong book policy</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>यदि आपको कोई क्षतिग्रस्त या गलत पुस्तक प्राप्त होती है, तो डिलीवरी के 48 घंटों के भीतर हमें पार्सल की फोटो के साथ <b>info@rajkamalprakashan.com</b> पर ई-मेल करें या हमारे हेल्पलाइन नंबर पर संपर्क करें। हम तुरंत निःशुल्क रिप्लेसमेंट भिजवाएँगे।</p>
                  </div>
                </div>
                {/* Item 8 */}
                <div className="cnt-acc-item" data-cat="returns">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>रिफंड प्रक्रिया में कितना समय लगता है? / How long does a refund take?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>रिफंड स्वीकृत होने के बाद 5 से 7 कार्य दिवसों के भीतर राशि आपके मूल भुगतान स्रोत (बैंक खाता/कार्ड/UPI) में वापस भेज दी जाती है।</p>
                  </div>
                </div>
                {/* Item 9 */}
                <div className="cnt-acc-item" data-cat="books">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>क्या आपकी पुस्तकें ई-बुक (E-Book) रूप में भी उपलब्ध हैं? / Are e-books available?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>हाँ, राजकमल प्रकाशन समूह की सैकड़ों लोकप्रिय पुस्तकें Amazon Kindle और Google Play Books पर ई-बुक रूप में उपलब्ध हैं। आप हमारी वेबसाइट के <a href="/ebooks/" style={{color: 'var(--cnt-accent)', fontWeight: 600, textDecoration: 'underline'}}>E-Books सेक्शन</a> में जाकर सीधे लिंक प्राप्त कर सकते हैं।</p>
                  </div>
                </div>
                {/* Item 10 */}
                <div className="cnt-acc-item" data-cat="books">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>यदि कोई पुस्तक 'Out of Stock' है, तो वह कब तक उपलब्ध होगी?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>हम नियमित रूप से आउट-ऑफ-स्टॉक पुस्तकों का पुनर्मुद्रण (Reprints) करते रहते हैं। पुस्तक पृष्ठ पर दिए गए "Notify Me" विकल्प के ज़रिए आप अपनी जानकारी दर्ज कर सकते हैं, जिससे पुस्तक आते ही आपको सूचना मिल जाएगी।</p>
                  </div>
                </div>
                {/* Item 11 */}
                <div className="cnt-acc-item" data-cat="account">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>क्या किताबें खरीदने के लिए अकाउंट बनाना अनिवार्य है?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>नहीं, लेकिन अकाउंट बनाने से आपको ऑर्डर ट्रैक करने, विशलिस्ट सहेजने, रिवॉर्ड पॉइंट्स अर्जित करने और भविष्य में तेज़ी से चेकआउट करने की सुविधा मिलती है।</p>
                  </div>
                </div>
                {/* Item 12 */}
                <div className="cnt-acc-item" data-cat="publishing">
                  <button type="button" className="cnt-acc-trigger" aria-expanded="false">
                    <span>मैं अपनी पुस्तक राजकमल से प्रकाशित करवाना चाहता/चाहती हूँ, क्या प्रक्रिया है?</span> <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="cnt-acc-body" hidden>
                    <p>कृपया प्रस्ताव भेजने से पहले हमारे <a href="/publishing-guidelines/" style={{color: 'var(--cnt-accent)', fontWeight: 600, textDecoration: 'underline'}}>प्रकाशन दिशा-निर्देश (Publishing Guidelines)</a> ध्यानपूर्वक पढ़ें। पांडुलिपि केवल MS Word (Unicode/Mangal Font) में 500 से 1200 शब्दों के पुस्तक परिचय के साथ ही स्वीकार की जाती है।</p>
                  </div>
                </div>
              </div>
              {/* Help box */}
              <div className="cnt-card" style={{marginTop: 32, textAlign: 'center', background: 'var(--cnt-soft)'}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.15rem', color: 'var(--cnt-text)'}}>Still Have Questions?</h3>
                <p style={{margin: '0 0 16px', fontSize: '0.92rem', color: 'var(--cnt-mute)'}}>Our reader support team is available Monday to Saturday, 10:00 AM to 6:00 PM IST.</p>
                <div style={{display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap'}}>
                  <a className="cnt-btn cnt-btn--primary" href="https://wa.me/919810281912?text=Hi%20Rajkamal%20Support" target="_blank" rel="noopener noreferrer">WhatsApp Helpline</a> <a className="cnt-btn cnt-btn--ghost" href="mailto:info@rajkamalprakashan.com">Email info@rajkamalprakashan.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <StripScript />
      <FaqBehaviour />
    </>
  );
}

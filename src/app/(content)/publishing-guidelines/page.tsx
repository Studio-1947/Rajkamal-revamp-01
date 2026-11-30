import type { Metadata } from "next";


/* Ported from the static public/publishing-guidelines/index.html. */

export const metadata: Metadata = { title: "Publishing Guidelines" };

export default function PublishingGuidelinesPage() {
  return (
    <>
      <main className="hp-main cnt-main">
        <div className="hp-wrap">
          <div className="cnt-topbar">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><b>Publishing Guidelines</b>
            </nav>
          </div>
          <section className="cnt-hero">
            <p className="cnt-hero__eyebrow">For Writers &amp; Translators • रचनाकारों के लिए</p>
            <h1 className="cnt-hero__title">Publishing Guidelines / प्रकाशन दिशा-निर्देश</h1>
            <p className="cnt-hero__sub">Everything you need to know before submitting a proposal or manuscript to Rajkamal Prakashan Samuh. Please review these editorial standards and submission criteria carefully.</p>
          </section>
          {/* Key highlights box */}
          <section className="cnt-section">
            <div className="cnt-card" style={{background: 'var(--cnt-soft)', borderColor: 'rgba(160,54,31,0.25)'}}>
              <h2 style={{margin: '0 0 12px', fontSize: '1.15rem', color: 'var(--cnt-accent)'}}>Key Submission Requirements at a Glance</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 14, fontSize: '0.92rem', color: 'var(--cnt-text)'}}>
                <div><b>1. Format:</b> MS Word (Doc/Docx) in Unicode / Mangal Font only.</div>
                <div><b>2. Synopsis:</b> Detailed summary between 500 to 1,200 words.</div>
                <div><b>3. Authenticity:</b> Strictly original work — no AI tools or automated translations.</div>
                <div><b>4. Evaluation:</b> Initial screening 6–8 weeks, full review 8–12 weeks.</div>
              </div>
            </div>
          </section>
          {/* The 16 Guidelines */}
          <section className="cnt-section">
            <div className="cnt-section__head">
              <h2 className="cnt-section__title">The 16 Official Guidelines / सोलह नियम एवं शर्तें</h2>
              <p className="cnt-section__sub">Standard editorial criteria governing all publication submissions</p>
            </div>
            <div className="cnt-accordions">
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>1.</b> कृपया प्रकाशन प्रस्ताव में सभी अपेक्षित जानकारियाँ साझा करें।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Please share all expected information in your publication proposal, including author bio, genre, target audience, and prior publication credits.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>2.</b> पांडुलिपि केवल MS Word/Doc (Unicode/Mangal Font) में ही भेजें।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Manuscripts must be submitted exclusively in digital MS Word (.docx) format typed in Unicode/Mangal font. Handwritten or legacy KrutiDev documents cannot be accepted.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>3.</b> AI या किसी अन्य ऑटोमैटेड टूल द्वारा लिखी गई या अनूदित सामग्री स्वीकार नहीं की जाएगी।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Content generated, authored, co-written, or machine-translated using Artificial Intelligence (AI) or automated software tools is strictly prohibited.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>4.</b> पुस्तक का 500 से 1200 शब्दों में विस्तृत परिचय अवश्य भेजें।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>When submitting a book proposal, you must provide a detailed 500–1200 word synopsis outlining the primary concept, narrative themes, and literary objectives.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>5.</b> प्रारंभिक सम्पादकीय मूल्यांकन में 6 से 8 सप्ताह का समय लग सकता है।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>The initial editorial screening of a proposal typically requires 6 to 8 weeks. We kindly request authors to maintain patience during this period.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>6.</b> सभी प्रस्ताव सम्पादकीय एवं प्रकाशकीय प्राथमिकताओं के आधार पर ही विचार किए जाएँगे।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Submissions are considered solely upon editorial merit, publishing standards, and current publishing calendar priorities.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>7.</b> पूरी पांडुलिपि माँगने का अर्थ अंतिम स्वीकृति नहीं है।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>If your initial proposal is shortlisted, our editors may request the complete manuscript. A manuscript request is part of the in-depth review process and does not imply final acceptance.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>8.</b> विस्तृत मूल्यांकन में 8 से 12 सप्ताह का समय लग सकता है।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Upon receiving the full manuscript, our editorial board assesses literary quality, readability, style, and cultural relevance. This comprehensive review takes 8 to 12 weeks.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>9.</b> मूल्यांकन अवधि के दौरान व्यक्तिगत पूछताछ का उत्तर देना संभव नहीं होगा।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>During the evaluation period, editors are unable to entertain phone calls, WhatsApp messages, or personal inquiries regarding manuscript progress.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>10.</b> पांडुलिपि की मूल प्रति अपने पास अवश्य सुरक्षित रखें।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Always retain original master copies of your manuscripts. Rajkamal Prakashan Samuh is not liable for files lost or corrupted in transit or technical errors.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>11.</b> छह माह तक उत्तर न मिलने पर लेखक पांडुलिपि अन्यत्र भेजने के लिए स्वतंत्र हैं।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>We endeavor to communicate decisions via email. If you receive no response within six months of submission, you are completely free to pitch elsewhere.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>12.</b> रॉयल्टी, वितरण और मार्केटिंग के नियम स्वीकृति के बाद ही तय होंगे।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Contractual terms, royalty rates, print runs, distribution territories, and marketing agreements are finalized only after formal editorial acceptance.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>13.</b> पांडुलिपि आपकी मौलिक रचना होनी चाहिए; अनुवाद के लिए NOC आवश्यक है।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>All works must be original. In the case of translations or anthologies, the translator/editor must secure written permission and No Objection Certificates (NOC) from the original copyright holder.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>14.</b> अस्वीकृत प्रस्ताव दोबारा न भेजें; नए विषयों पर नए प्रस्ताव आमंत्रित हैं।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Please do not resubmit rejected manuscripts. However, we enthusiastically encourage authors to pitch fresh proposals on new topics.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>15.</b> अस्वीकृति का विशेष कारण बताने के लिए संस्थान बाध्य नहीं है।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>If a submission does not align with our immediate publishing schedule, the house is under no obligation to provide detailed critique or reasons for rejection.</p>
              </article>
              <article className="cnt-card" style={{marginBottom: 12}}>
                <h3 style={{margin: '0 0 6px', fontSize: '1.02rem', color: 'var(--cnt-text)'}}><b>16.</b> दिशा-निर्देशों का पालन न करने पर प्रस्ताव पर विचार नहीं किया जाएगा।</h3>
                <p style={{margin: 0, fontSize: '0.9rem', color: 'var(--cnt-mute)'}}>Proposals that do not adhere to these guidelines will not be entered into the editorial review cycle.</p>
              </article>
            </div>
          </section>
          {/* Submission CTA */}
          <section className="cnt-section">
            <div className="cnt-card" style={{textAlign: 'center', padding: '36px 20px', background: 'linear-gradient(135deg,rgba(160,54,31,0.08),transparent)'}}>
              <h3 style={{margin: '0 0 8px', fontSize: '1.3rem', color: 'var(--cnt-text)'}}>दिशा-निर्देश पढ़ लिए? अब अपनी पुस्तक का प्रस्ताव भेजें</h3>
              <p style={{margin: '0 auto 20px', maxWidth: '54ch', fontSize: '0.95rem', color: 'var(--cnt-mute)'}}>Send your manuscript synopsis, sample chapters, and author biography to our acquisitions desk.</p>
              <a className="cnt-btn cnt-btn--primary" href="mailto:info@rajkamalprakashan.com?subject=Publication%20Proposal">Submit Proposal (info@rajkamalprakashan.com)</a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

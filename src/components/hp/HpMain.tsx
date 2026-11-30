import { GlowFrame } from "@/components/offers/GlowFrame";
import { HP_CARDS } from "@/lib/hp";

/** Hindi Pakhwada: the campaign banner (with the hover glow) and the nine collection tiles. */
export function HpMain() {
  return (
    <main className="hp-main">
      <div className="hp-wrap">
        <h1 className="hp-sr">साथ जुड़ें, साथ पढ़ें</h1>
        <GlowFrame>
          <img className="hp-banner" src="/hp/assets/banner_for_offer.jpg" alt="राजकमल प्रकाशन समूह — साथ जुड़ें, साथ पढ़ें। हिंदी पखवाड़ा, 15 से 30 सितंबर। 10% छूट और मुफ़्त डिलीवरी। ₹2000 पर 5%, ₹5000 और ₹10000 पर 7% अतिरिक्त छूट।" width={4416} height={2018} fetchPriority="high" />
        </GlowFrame>
        <section className="hp-grid" aria-label="अपनी पसंद से जुड़ें">
          {HP_CARDS.map((c) => (
            <a key={c.slug} className="hp-card" href={"/books/?c=" + c.slug + "&from=hp"}>
              <span className="hp-art"><img src={"/hp/assets/" + c.art} alt="" width={160} height={127} loading="lazy" /></span>{" "}
              <span className="hp-label">
                <span>{c.label}</span>
                <svg className="hp-go" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12.5" cy="12.5" r={9} /><path d="M12.9198 17L12.1327 16.1415L14.8659 13.127H8V11.873H14.8659L12.1327 8.86334L12.9198 8L17 12.5L12.9198 17Z" /></svg>
              </span>
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}

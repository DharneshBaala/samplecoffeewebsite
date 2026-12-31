const PILLARS = [
  {
    number: "01",
    title: "Direct-Trade Sourcing",
    body: "We partner directly with smallholder farms in Ethiopia, Colombia, and Guatemala — paying above Fair Trade minimums every harvest.",
  },
  {
    number: "02",
    title: "Small-Batch Roasting",
    body: "Every Tuesday and Friday, we roast 12 kg lots on our cast-iron drum roaster to highlight clarity, sweetness, and origin character.",
  },
  {
    number: "03",
    title: "Baked Before Sunrise",
    body: "Our laminated croissants and seasonal morning buns rest for 72 hours and come straight out of the deck oven at 6:45 AM.",
  },
];

export default function Story() {
  return (
    <section id="story" className="section section--cream">
      <div className="container story-grid">
        <div className="story-media">
          <img
            src={`${import.meta.env.BASE_URL}images/pourover-craft.jpg`}
            alt="Steaming glass pour-over coffee carafe beside roasted whole beans on travertine stone"
            loading="lazy"
          />
          <div className="story-caption">
            <strong>House Filter Feature</strong>
            <span>Ethiopia Yirgacheffe &bull; Jasmine, White Peach, Bergamot</span>
          </div>
        </div>

        <div className="story-copy">
          <p className="eyebrow">Our Craft</p>
          <h2 className="section-title">
            Coffee treated like seasonal cooking, <em>never</em> rushed.
          </h2>
          <p className="section-lead">
            Roast &amp; Ritual began as a neighborhood tasting table in 2021. Today, we remain a
            focused espresso bar, micro-roastery, and morning bakery designed for unhurried
            conversation.
          </p>

          <div className="pillars">
            {PILLARS.map((pillar) => (
              <article key={pillar.number} className="pillar">
                <span className="pillar__num">{pillar.number}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

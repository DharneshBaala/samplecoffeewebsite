export default function Hero() {
  return (
    <section id="top" className="hero">
      <div
        className="hero__bg"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-espresso.jpg)` }}
        aria-hidden="true"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--light">Small-Batch Roastery &bull; Roasted Every Tuesday</p>
        <h1 className="hero__title">
          Slow mornings,
          <br />
          <em>honest</em> single-origin coffee.
        </h1>
        <p className="hero__lead">
          Seasonal micro-lots pulled with precision, hand-poured V60 filter brews, and warm
          sourdough pastries baked at dawn.
        </p>

        <div className="hero__actions">
          <a href="#menu" className="btn btn--accent">
            Explore the Menu
          </a>
          <a href="#inquire" className="btn btn--ghost-light">
            Book a Table or Catering
          </a>
        </div>

        <dl className="hero__meta">
          <div>
            <dt>Open Daily</dt>
            <dd>7:00 AM – 6:30 PM</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>42 Mercer Lane, Brookside</dd>
          </div>
          <div>
            <dt>Roast Schedule</dt>
            <dd>Tuesdays &amp; Fridays</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

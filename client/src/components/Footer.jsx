export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="visit" className="footer">
      <div className="container footer__grid">
        <div>
          <p className="brand__text footer__brand">
            Roast <em>&amp;</em> Ritual
          </p>
          <p className="footer__copy">
            Independent specialty coffee roastery and neighborhood bakery focused on seasonal
            micro-lots and calm morning craft.
          </p>
        </div>

        <div>
          <h4>Hours</h4>
          <ul className="footer__list">
            <li>Mon – Fri: 7:00 AM – 6:30 PM</li>
            <li>Saturday: 7:30 AM – 7:00 PM</li>
            <li>Sunday: 8:00 AM – 5:00 PM</li>
          </ul>
        </div>

        <div>
          <h4>Visit Us</h4>
          <ul className="footer__list">
            <li>42 Mercer Lane, Suite B</li>
            <li>Brookside District</li>
            <li>
              <a href="mailto:hello@roastandritual.example">hello@roastandritual.example</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} Roast &amp; Ritual Coffee Co. All rights reserved.</p>
        <p>Handcrafted &amp; documented for full client ownership.</p>
      </div>
    </footer>
  );
}

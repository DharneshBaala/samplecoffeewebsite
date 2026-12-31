import { useEffect, useState } from "react";
import { MENU_CATEGORIES } from "../data/fallbackMenu.js";
import { fetchMenuItems } from "../services/api.js";

function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

export default function MenuSection() {
  const [items, setItems] = useState([]);
  const [source, setSource] = useState("loading");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let mounted = true;
    fetchMenuItems().then((result) => {
      if (!mounted) return;
      setItems(result.items);
      setSource(result.source);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="section section--sand">
      <div className="container">
        <div className="menu-header">
          <div>
            <p className="eyebrow">Daily Menu</p>
            <h2 className="section-title">Poured to order, roasted fresh.</h2>
          </div>

          <div className="menu-tabs" role="tablist" aria-label="Filter menu by category">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`tab-btn ${isActive ? "tab-btn--active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article key={item._id || item.name} className="menu-card">
              <div className="menu-card__top">
                <span className="menu-card__category">{item.category}</span>
                {item.featured && <span className="menu-card__badge">House Favorite</span>}
              </div>

              <div className="menu-card__heading">
                <h3>{item.name}</h3>
                <span className="menu-card__price">{formatPrice(item.price)}</span>
              </div>

              <p className="menu-card__desc">{item.description}</p>

              {Array.isArray(item.tastingNotes) && item.tastingNotes.length > 0 && (
                <ul className="notes" aria-label="Tasting notes">
                  {item.tastingNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <p className="menu-footnote">
          Oat, almond, and lactose-free milk available at no extra charge.{" "}
          {source === "api" && (
            <span className="status-pill status-pill--live">Live API Menu</span>
          )}
        </p>
      </div>
    </section>
  );
}

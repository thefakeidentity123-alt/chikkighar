import { CRAFT_PILLARS } from '../data/chikkiData';

export default function CraftSection() {
  return (
    <section id="craft">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">The Chikki Ghar Standard</div>
          <h2 className="section-title">Small-Batch Craft, Zero Compromise</h2>
          <div className="luxury-divider">
            <span />
          </div>
        </div>

        <div className="craft-grid">
          {CRAFT_PILLARS.map((pillar) => (
            <div className="craft-card" key={pillar.num}>
              <div className="craft-num">{pillar.num}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

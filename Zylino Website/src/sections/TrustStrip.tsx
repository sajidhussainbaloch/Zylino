import { TRUST_ITEMS } from '../data/content';
import { ScrollReveal } from '../components/ScrollReveal';
import './TrustStrip.css';

export function TrustStrip() {
  return (
    <ScrollReveal>
      <section className="trust-strip">
        <div className="container">
          <div className="trust-strip__inner">
            {TRUST_ITEMS.map((item, i) => (
              <div key={item} className="trust-strip__item">
                {i > 0 && <span className="trust-strip__separator" aria-hidden="true" />}
                <span className="trust-strip__dot" aria-hidden="true" />
                <span className="trust-strip__text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

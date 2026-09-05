import { WHY_ZYLINO } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import './WhyZylino.css';

export function WhyZylino() {
  return (
    <section className="why" id="why">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            label="Why Zylino"
            title="Built differently, from concept to launch"
            description="Every project gets the same focused attention to quality, performance, and business outcomes."
          />
        </ScrollReveal>

        <div className="why__grid">
          {WHY_ZYLINO.map((item, i) => (
            <ScrollReveal key={item.number} delay={i * 80}>
              <div className="why__item">
                <div className="why__item-number">{item.number}</div>
                <div className="why__item-content">
                  <h3 className="why__item-title">{item.title}</h3>
                  <p className="why__item-description">{item.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

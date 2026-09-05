import { SERVICES } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import './Services.css';

export function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            label="What we do"
            title="Services built around your business"
            description="From concept to deployment, we handle the complete digital development process."
          />
        </ScrollReveal>

        <div className="services__grid">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 80}>
              <div className="services__card">
                <div className="services__card-number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-description">{service.description}</p>
                <div className="services__card-line" aria-hidden="true" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

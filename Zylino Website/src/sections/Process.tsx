import { PROCESS_STEPS } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import './Process.css';

export function Process() {
  return (
    <section className="process" id="process">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            label="How we work"
            title="A clear path from idea to launch"
            description="Four focused phases that turn your vision into a working digital product."
          />
        </ScrollReveal>

        <div className="process__timeline">
          <div className="process__line" aria-hidden="true" />
          {PROCESS_STEPS.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 120}>
              <div className="process__step">
                <div className="process__step-marker">
                  <div className="process__step-dot" />
                  {i < PROCESS_STEPS.length - 1 && <div className="process__step-connector" />}
                </div>
                <div className="process__step-content">
                  <div className="process__step-number">{step.number}</div>
                  <h3 className="process__step-title">{step.title}</h3>
                  <p className="process__step-description">{step.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { TECHNOLOGIES } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import './Technology.css';

export function Technology() {
  return (
    <section className="technology">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            label="Technology"
            title="Built with modern tools"
            description="Technologies selected for performance, maintainability, and results."
          />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="technology__strip">
            {TECHNOLOGIES.map((tech) => (
              <span key={tech} className="technology__item">
                {tech}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

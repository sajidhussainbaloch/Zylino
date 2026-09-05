import { Button } from '../components/Button';
import { ScrollReveal } from '../components/ScrollReveal';
import './FinalCTA.css';

export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="final-cta__bg" aria-hidden="true" />
      <div className="container">
        <ScrollReveal>
          <div className="final-cta__content">
            <h2 className="final-cta__title">Have a project in mind?</h2>
            <p className="final-cta__description">
              Tell us what you're trying to build and we'll help turn the idea
              into a clear digital solution.
            </p>
            <Button href="#contact" variant="primary" size="lg">
              Start a Project
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

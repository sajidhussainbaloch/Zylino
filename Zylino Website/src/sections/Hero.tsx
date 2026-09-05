import { Button } from '../components/Button';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__gradient" />
        <svg className="hero__grid" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Geometric node system */}
          <g className="hero__nodes" stroke="rgba(45,212,160,0.15)" strokeWidth="1">
            {/* Horizontal lines */}
            <line x1="200" y1="200" x2="500" y2="180" />
            <line x1="500" y1="180" x2="750" y2="300" />
            <line x1="750" y1="300" x2="1000" y2="250" />
            <line x1="300" y1="400" x2="600" y2="350" />
            <line x1="600" y1="350" x2="850" y2="450" />
            <line x1="850" y1="450" x2="1050" y2="400" />
            <line x1="150" y1="550" x2="400" y2="500" />
            <line x1="400" y1="500" x2="700" y2="580" />
            <line x1="700" y1="580" x2="950" y2="520" />
            {/* Vertical connectors */}
            <line x1="500" y1="180" x2="600" y2="350" />
            <line x1="750" y1="300" x2="850" y2="450" />
            <line x1="400" y1="500" x2="500" y2="180" />
            <line x1="600" y1="350" x2="700" y2="580" />
          </g>
          {/* Nodes */}
          <g className="hero__dots">
            <circle cx="200" cy="200" r="3" fill="#2DD4A0" opacity="0.6" />
            <circle cx="500" cy="180" r="4" fill="#2DD4A0" opacity="0.8" />
            <circle cx="750" cy="300" r="3" fill="#2DD4A0" opacity="0.5" />
            <circle cx="1000" cy="250" r="3" fill="#2DD4A0" opacity="0.4" />
            <circle cx="300" cy="400" r="2.5" fill="#5EEAD4" opacity="0.5" />
            <circle cx="600" cy="350" r="4" fill="#2DD4A0" opacity="0.7" />
            <circle cx="850" cy="450" r="3" fill="#2DD4A0" opacity="0.6" />
            <circle cx="1050" cy="400" r="2.5" fill="#5EEAD4" opacity="0.4" />
            <circle cx="150" cy="550" r="2" fill="#2DD4A0" opacity="0.3" />
            <circle cx="400" cy="500" r="3.5" fill="#2DD4A0" opacity="0.6" />
            <circle cx="700" cy="580" r="3" fill="#2DD4A0" opacity="0.5" />
            <circle cx="950" cy="520" r="2.5" fill="#5EEAD4" opacity="0.4" />
          </g>
        </svg>
      </div>

      <div className="container hero__content">
        <div className="hero__text">
          <h1 className="hero__title">
            Digital products built for{' '}
            <span className="hero__title-accent">ambitious</span> businesses.
          </h1>
          <p className="hero__description">
            Zylino designs and develops high-performance websites, web applications,
            automation systems, and AI-powered digital experiences.
          </p>
          <div className="hero__ctas">
            <Button href="#contact" variant="primary" size="lg">
              Start a Project
            </Button>
            <Button href="#work" variant="secondary" size="lg">
              View Our Work
            </Button>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator" aria-hidden="true">
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

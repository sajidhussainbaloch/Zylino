import { CONCEPT_PROJECTS } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import './FeaturedWork.css';

export function FeaturedWork() {
  return (
    <section className="featured-work" id="work">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            label="Our work"
            title="Selected projects"
            description="A selection of projects showcasing different capabilities and industries."
          />
        </ScrollReveal>

        <div className="featured-work__grid">
          {CONCEPT_PROJECTS.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 100}>
              <article className="featured-work__card">
                <div className="featured-work__card-visual">
                  <div className="featured-work__card-mockup">
                    <div className="featured-work__card-browser">
                      <div className="featured-work__card-dots" aria-hidden="true">
                        <span /><span /><span />
                      </div>
                      <div className="featured-work__card-url">
                        {project.title.toLowerCase().replace(/\s+/g, '-')}.com
                      </div>
                    </div>
                    <div className="featured-work__card-screen">
                      <div className="featured-work__card-placeholder">
                        <div className="featured-work__card-ph-line" style={{ width: '60%' }} />
                        <div className="featured-work__card-ph-line" style={{ width: '80%' }} />
                        <div className="featured-work__card-ph-line" style={{ width: '45%' }} />
                        <div className="featured-work__card-ph-block" />
                        <div className="featured-work__card-ph-row">
                          <div className="featured-work__card-ph-box" />
                          <div className="featured-work__card-ph-box" />
                          <div className="featured-work__card-ph-box" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="featured-work__card-badge">Concept Project</div>
                </div>
                <div className="featured-work__card-info">
                  <div className="featured-work__card-meta">
                    <span className="featured-work__card-category">{project.category}</span>
                  </div>
                  <h3 className="featured-work__card-title">{project.title}</h3>
                  <p className="featured-work__card-description">{project.description}</p>
                  <div className="featured-work__card-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="featured-work__card-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SITE } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import './About.css';

export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__layout">
          <ScrollReveal>
            <SectionHeading
              label="About"
              title="An independent digital development studio"
            />
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="about__content">
              <p className="about__text">
                Zylino is an independent digital development studio focused on creating
                modern websites, software, automation, and intelligent digital systems.
              </p>
              <p className="about__text">
                We work with businesses that need serious digital work done well.
                From high-performance websites to custom web applications, AI integration,
                and end-to-end automation — every project is built with precision and purpose.
              </p>
              <p className="about__text">
                Our approach is direct: understand the problem, design the solution,
                build it properly, and deliver it ready for the real world.
              </p>
              <div className="about__contact-link">
                <a href={`mailto:${SITE.email}`} className="about__email">
                  {SITE.email}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

import { usePortfolio } from "../intents/usePortfolio.js";
import { FaDiscord, FaEnvelope, FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import ArrowIcon from "./icons/ArrowIcon.jsx";
import InteractiveGrid from "./components/InteractiveGrid.jsx";
import ProjectGrid from "./components/ProjectGrid.jsx";
import Reveal from "./components/Reveal.jsx";
import SectionLabel from "./components/SectionLabel.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import ToolingSection from "./components/ToolingSection.jsx";
import AiAgentsSection from "./components/AiAgentsSection.jsx";
import CertificationsSection from "./components/CertificationsSection.jsx";

function About() {
  return (
    <section className="about section-wrap" id="enfoque">
      <Reveal>
        <SectionLabel number="02">Enfoque</SectionLabel>
      </Reveal>
      <div className="about__grid">
        <Reveal className="about__heading">
          <h2>Procesos, redes<br />y <em>sistemas locales.</em></h2>
        </Reveal>
        <Reveal className="about__copy" delay={100}>
          <p>
            Estudio ingeniería y analizo la interacción entre componentes, servicios y datos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-wrap" id="contacto">
      <Reveal>
        <SectionLabel number="05">Contacto</SectionLabel>
      </Reveal>
      <div className="contact__content">
        <Reveal>
          <h2>Conversemos<br /><em>de un proyecto.</em></h2>
        </Reveal>
        <Reveal className="contact__social-reveal" delay={100}>
          <div className="contact__hexes" role="group" aria-label="Redes y contacto">
            <a className="contact__hex" href="https://github.com/eynorxix" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub aria-hidden="true" />
            </a>
            <span className="contact__hex" role="img" aria-label="LinkedIn" title="LinkedIn">
              <FaLinkedinIn aria-hidden="true" />
            </span>
            <span className="contact__hex" role="img" aria-label="X" title="X">
              <FaXTwitter aria-hidden="true" />
            </span>
            <span className="contact__hex" role="img" aria-label="Discord" title="Discord">
              <FaDiscord aria-hidden="true" />
            </span>
            <span className="contact__hex" role="img" aria-label="Email" title="Email">
              <FaEnvelope aria-hidden="true" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const { state, selectFilter, toggleMenu, closeMenu } = usePortfolio();

  return (
    <>
      <div className="page-shell" id="inicio">
        <SiteHeader
          menuOpen={state.menuOpen}
          onToggleMenu={toggleMenu}
          onCloseMenu={closeMenu}
        />
        <div className="page-scale">
          <main>
            <section className="hero section-wrap">
              <InteractiveGrid />
              <div className="hero__content">
                <Reveal>
                  <p className="eyebrow hero__eyebrow">Ingeniería · Perfil técnico</p>
                  <h1>Sistemas<br /><em>en práctica.</em></h1>
                  <p className="hero__description">
                    Estudiante de ingeniería; desarrollo prototipos de software y servicios locales.
                  </p>
                  <div className="hero__actions">
                    <a className="button button--primary" href="#proyectos">
                      Ver proyectos <ArrowIcon />
                    </a>
                    <a className="button button--outline" href="https://github.com/eynorxix" target="_blank" rel="noreferrer">
                      Mi GitHub <ArrowIcon diagonal />
                    </a>
                  </div>
                </Reveal>
                <div className="hero__meta" aria-label="Contexto">
                    <span>Enfoque</span>
                    <span>bajo nivel <i>·</i> concurrencia <i>·</i> binarios nativos</span>
                </div>
              </div>
              <a className="scroll-cue" href="#proyectos" aria-label="Desplazarse a proyectos">
                <span>Explora lo que estoy construyendo</span>
                <span>↓</span>
              </a>
            </section>

            <section className="projects section-wrap" id="proyectos">
              <Reveal>
                <div className="section-heading">
                  <div>
                    <SectionLabel number="01">Casos técnicos</SectionLabel>
                    <h2>Proyectos <em>seleccionados.</em></h2>
                  </div>
                </div>
              </Reveal>
              <ProjectGrid activeFilter={state.activeFilter} onSelectFilter={selectFilter} />
              <Reveal className="projects__all">
                <span>Repositorio público</span>
                <a href="https://github.com/eynorxix" target="_blank" rel="noreferrer">
                  GitHub <ArrowIcon diagonal />
                </a>
              </Reveal>
            </section>

            <About />
            <ToolingSection />
            <AiAgentsSection />
            <CertificationsSection />
            <Contact />
          </main>
        </div>
      </div>
    </>
  );
}

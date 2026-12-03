import { certifications } from "../../model/profileData.js";
import Reveal from "./Reveal.jsx";
import SectionLabel from "./SectionLabel.jsx";

export default function CertificationsSection() {
  return (
    <section className="certifications section-wrap" id="certificaciones">
      <Reveal>
        <SectionLabel number="04">Formación</SectionLabel>
        <div className="section-heading">
          <div><h2>Certificaciones.</h2></div>
        </div>
      </Reveal>
      {certifications.length > 0 ? (
        <div className="certifications__grid">
          {certifications.map((certification) => (
            <article className="certification-card" key={certification.name}>
              <span className="eyebrow">{certification.issuer}</span>
              <h3>{certification.name}</h3>
              <p>{certification.date}</p>
            </article>
          ))}
        </div>
      ) : (
        <Reveal className="certifications__empty">
          <span className="certifications__empty-mark">—</span>
          <div>
            <h3>Sin registros por ahora.</h3>
          </div>
        </Reveal>
      )}
    </section>
  );
}

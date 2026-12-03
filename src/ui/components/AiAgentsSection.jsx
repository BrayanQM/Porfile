import { aiAgents } from "../../model/profileData.js";
import PixelIcon from "../icons/PixelIcon.jsx";
import Reveal from "./Reveal.jsx";
import SectionLabel from "./SectionLabel.jsx";

export default function AiAgentsSection() {
  return (
    <section className="ai-section section-wrap" id="agentes">
      <Reveal>
        <SectionLabel number="03">Agentes de IA</SectionLabel>
      </Reveal>
      <div className="ai-section__intro">
        <Reveal className="ai-section__heading">
          <h2>Flujos de trabajo<br /><em>asistidos.</em></h2>
        </Reveal>
      </div>
      <div className="agent-grid">
        {aiAgents.map((agent, index) => (
          <Reveal className="agent-card" delay={index * 60} key={agent.name}>
            <div className="agent-card__topline">
              <span className="agent-card__number">0{index + 1}</span>
            </div>
            <h3><PixelIcon name={agent.icon} />{agent.name}</h3>
            <p>{agent.detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

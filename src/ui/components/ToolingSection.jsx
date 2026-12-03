import { linuxTimeline, toolColumns } from "../../model/profileData.js";
import {
  SiArchlinux,
  SiEndeavouros,
  SiLinuxmint,
  SiOmarchy,
  SiUbuntu,
  SiZorin,
} from "react-icons/si";
import DurdrawText from "../icons/DurdrawText.jsx";
import PixelIcon from "../icons/PixelIcon.jsx";
import Reveal from "./Reveal.jsx";

const distributionIcons = {
  Ubuntu: SiUbuntu,
  Mint: SiLinuxmint,
  Zorin: SiZorin,
  Arch: SiArchlinux,
  EndeavourOS: SiEndeavouros,
  Omarchy: SiOmarchy,
};

export default function ToolingSection() {
  return (
    <section className="tooling section-wrap" id="herramientas">
      <Reveal className="tooling__table-reveal">
        <div className="tool-table__scroll" role="region" aria-label="Herramientas, frameworks y arquitectura" tabIndex="0">
          <table className="tool-table">
            <caption className="sr-only">Herramientas, frameworks y arquitectura</caption>
            <thead>
              <tr>
                {toolColumns.map((column) => (
                  <th scope="col" key={column.id}>{column.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {toolColumns.map((column) => (
                  <td data-label={column.title} key={column.id}>
                    <ul className="tool-table__items">
                      {column.items.map((item) => (
                        <li key={item.name}>
                          {item.mark
                            ? <DurdrawText className="tool-table__mark" text={item.mark} />
                            : <PixelIcon name={item.icon} />}
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal className="linux-matrix">
        <h3 className="linux-matrix__title">Recorrido Linux</h3>
        <ul className="linux-matrix__grid" aria-label="Distribuciones utilizadas, en orden">
          {linuxTimeline.map((distribution) => {
            const DistributionIcon = distributionIcons[distribution];
            const isCurrent = distribution === "Omarchy";

            return (
              <li className={`linux-matrix__item${isCurrent ? " is-current" : ""}`} key={distribution}>
                <DistributionIcon className="linux-matrix__icon" aria-hidden="true" />
                <span>{distribution}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

import ArrowIcon from "../icons/ArrowIcon.jsx";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#herramientas", label: "Herramientas" },
  { href: "#enfoque", label: "Enfoque" },
  { href: "#agentes", label: "IA" },
  { href: "#certificaciones", label: "Certificaciones" },
  { href: "#contacto", label: "Contacto" },
];

export default function SiteHeader({ menuOpen, onToggleMenu, onCloseMenu }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#inicio" onClick={onCloseMenu} aria-label="Eynor, inicio">
        <span className="wordmark__symbol">e.</span>
        <span>eynor</span>
      </a>

      <button
        className={`menu-toggle${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={onToggleMenu}
      >
        <span />
        <span className="sr-only">{menuOpen ? "Cerrar menú" : "Abrir menú"}</span>
      </button>

      <nav
        id="primary-navigation"
        className={`site-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Navegación principal"
      >
        {links.map((link) => (
          <a href={link.href} key={link.href} onClick={onCloseMenu}>
            {link.label}
          </a>
        ))}
        <a
          className="nav-github"
          href="https://github.com/eynorxix"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  );
}

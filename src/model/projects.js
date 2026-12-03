export const projects = [
  {
    id: "mcp-durdraw",
    number: "01",
    category: "Herramienta",
    title: "MCP-Durdraw",
    icon: "mcp",
    description: "Servidor local que expone acciones de Durdraw a agentes compatibles.",
    technologies: [
      { name: "MCP", icon: "mcp" },
      { name: "TUI", icon: "terminal" },
      { name: "Automatización", icon: "terminal" },
    ],
    href: "https://github.com/eynorxix/Mcp-Durdraw",
    featured: true,
  },
  {
    id: "local-agent",
    number: "02",
    category: "Experimento",
    title: "Agente con modelos locales",
    icon: "local-models",
    description: "Prototipo de agente con modelos locales y herramientas conectadas.",
    technologies: [
      { name: "Modelos locales", icon: "local-models" },
      { name: "Integración de herramientas", icon: "mcp" },
    ],
    href: "https://github.com/eynorxix?tab=repositories",
  },
  {
    id: "vpn-local",
    number: "03",
    category: "Sistemas",
    title: "vpn_local",
    icon: "linux",
    description: "Prototipo de redes locales con configuración y empaquetado nativo.",
    technologies: [
      { name: "Red local", icon: "linux" },
      { name: "Linux", icon: "linux" },
      { name: "CLI", icon: "terminal" },
    ],
    href: "https://github.com/eynorxix/vpn_local",
  },
  {
    id: "perlin",
    number: "04",
    category: "Experimento",
    title: "Ruido de Perlin",
    icon: "blender",
    description: "Visualización de ruido procedural mediante mallas y patrones generativos.",
    technologies: [
      { name: "Ruido procedural", icon: "blender" },
      { name: "Mallas", icon: "blender" },
    ],
    href: "https://github.com/eynorxix/perlin",
  },
  {
    id: "blog-docker",
    number: "05",
    category: "Aplicación",
    title: "Blog con Docker Compose",
    icon: "docker-compose",
    description: "Aplicación web preparada para ejecutarse en contenedores reproducibles.",
    technologies: [
      { name: "Contenedores", icon: "docker-compose" },
      { name: "Aplicación web", icon: "react" },
    ],
    href: "https://github.com/BrayanQM/Blog-PHP-Docker_Compose",
  },
];

export const projectFilters = ["Todos", "Herramientas", "Sistemas", "Experimentos"];

export function filterProjects(items, filter) {
  if (filter === "Todos") return items;
  if (filter === "Herramientas") {
    return items.filter((project) => ["Herramienta", "Aplicación"].includes(project.category));
  }
  if (filter === "Experimentos") {
    return items.filter((project) => project.category === "Experimento");
  }
  return items.filter((project) => project.category === filter);
}

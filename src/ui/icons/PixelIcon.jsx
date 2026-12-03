const iconModules = import.meta.glob("../../assets/icons/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});

const iconUrls = Object.fromEntries(
  Object.entries(iconModules).map(([path, url]) => [
    path.split("/").pop().replace(/\.svg$/, ""),
    url,
  ]),
);

export default function PixelIcon({ name, className = "" }) {
  const src = iconUrls[name];
  if (!src) throw new Error(`Unknown portfolio icon: ${name}`);

  return <img className={`pixel-icon${className ? ` ${className}` : ""}`} src={src} alt="" aria-hidden="true" />;
}

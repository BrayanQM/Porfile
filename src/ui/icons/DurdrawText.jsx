const glyphModules = {
  ...import.meta.glob("../../assets/fonts/durdraw/mayusculas/*.txt", {
    eager: true,
    import: "default",
    query: "?raw",
  }),
  ...import.meta.glob("../../assets/fonts/durdraw/numeros/*.txt", {
    eager: true,
    import: "default",
    query: "?raw",
  }),
};

const glyphArt = Object.fromEntries(
  Object.entries(glyphModules).map(([path, art]) => [
    path.split("/").pop().replace(/\.txt$/, ""),
    art,
  ]),
);

function parseGlyph(character) {
  const art = glyphArt[character];
  if (!art) throw new Error(`Unknown Durdraw font glyph: ${character}`);

  const rows = art.replace(/\r/g, "").split("\n");
  while (rows.length && !rows[0].trim()) rows.shift();
  while (rows.length && !rows.at(-1).trim()) rows.pop();

  const filledColumns = rows.flatMap((row) =>
    [...row].flatMap((pixel, index) => (pixel === "█" ? [index] : [])),
  );
  const left = Math.min(...filledColumns);
  const right = Math.max(...filledColumns);

  return rows.map((row) => row.slice(left, right + 1));
}

export default function DurdrawText({ text, className = "" }) {
  const glyphs = [...text.toUpperCase()].map((character) => ({
    character,
    rows: parseGlyph(character),
  }));
  const height = Math.max(...glyphs.map(({ rows }) => rows.length));
  const gap = 2;
  const width = glyphs.reduce(
    (total, { rows }) => total + Math.max(...rows.map((row) => row.length)),
    gap * (glyphs.length - 1),
  );

  let offsetX = 0;
  const pixels = glyphs.flatMap(({ character, rows }, glyphIndex) => {
    const glyphWidth = Math.max(...rows.map((row) => row.length));
    const offsetY = Math.floor((height - rows.length) / 2);
    const glyphPixels = rows.flatMap((row, y) =>
      [...row].flatMap((pixel, x) =>
        pixel === "█"
          ? [<rect key={`${glyphIndex}-${y}-${x}`} x={offsetX + x} y={offsetY + y} width="1" height="1" fill="currentColor" />]
          : [],
      ),
    );
    offsetX += glyphWidth + gap;
    return glyphPixels;
  });

  return (
    <svg
      className={`durdraw-text${className ? ` ${className}` : ""}`}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {pixels}
    </svg>
  );
}

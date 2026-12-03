import { useEffect, useRef } from "react";

const CELL_SIZE = 14;
const TRAIL_LIFETIME = 420;

export default function InteractiveGrid() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const gridHost = sectionRef.current;
    const grid = gridRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const section = gridHost?.closest(".hero");
    if (!section || !grid || !canvas || !context || reducedMotion.matches) return undefined;

    const cells = new Map();
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    let columns = 0;
    let rows = 0;
    let frame = 0;
    let previousCell = null;

    const resize = () => {
      const bounds = section.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(bounds.width * ratio);
      canvas.height = Math.round(bounds.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Math.ceil(bounds.width / CELL_SIZE);
      rows = Math.ceil(bounds.height / CELL_SIZE);
      cells.clear();
      previousCell = null;
    };

    const draw = (time) => {
      const bounds = section.getBoundingClientRect();
      context.clearRect(0, 0, bounds.width, bounds.height);

      for (const [key, bornAt] of cells) {
        const age = time - bornAt;
        if (age >= TRAIL_LIFETIME) {
          cells.delete(key);
          continue;
        }

        const column = key % columns;
        const row = Math.floor(key / columns);
        const fade = 1 - age / TRAIL_LIFETIME;
        context.globalAlpha = fade * 0.62;
        context.fillStyle = accent;
        context.fillRect(
          column * CELL_SIZE + 1,
          row * CELL_SIZE + 1,
          CELL_SIZE - 3,
          CELL_SIZE - 3,
        );
      }

      context.globalAlpha = 1;
      frame = cells.size ? requestAnimationFrame(draw) : 0;
    };

    const addCell = (column, row, time) => {
      if (column < 0 || column >= columns || row < 0 || row >= rows) return;
      cells.set(row * columns + column, time);
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = section.getBoundingClientRect();
      const column = Math.floor((event.clientX - bounds.left) / CELL_SIZE);
      const row = Math.floor((event.clientY - bounds.top) / CELL_SIZE);
      const currentCell = { column, row };
      const start = previousCell ?? currentCell;
      const distance = Math.max(
        Math.abs(currentCell.column - start.column),
        Math.abs(currentCell.row - start.row),
      );
      const now = performance.now();

      for (let step = 0; step <= distance; step += 1) {
        const progress = distance ? step / distance : 1;
        addCell(
          Math.round(start.column + (currentCell.column - start.column) * progress),
          Math.round(start.row + (currentCell.row - start.row) * progress),
          now,
        );
      }

      previousCell = currentCell;
      grid.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 24}px`);
      grid.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 24}px`);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onPointerEnter = () => {
      previousCell = null;
    };
    const onPointerLeave = () => {
      previousCell = null;
      grid.style.setProperty("--pointer-x", "0px");
      grid.style.setProperty("--pointer-y", "0px");
    };

    const observer = new ResizeObserver(resize);
    observer.observe(section);
    resize();
    section.addEventListener("pointerenter", onPointerEnter, { passive: true });
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      observer.disconnect();
      section.removeEventListener("pointerenter", onPointerEnter);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-grid" ref={sectionRef} aria-hidden="true">
      <div className="hero-grid__lines" ref={gridRef} />
      <canvas className="hero-grid__trail" ref={canvasRef} />
    </div>
  );
}

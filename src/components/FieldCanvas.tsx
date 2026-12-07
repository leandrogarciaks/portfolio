import { useEffect, useRef } from "react";

export type FieldCanvasConfig = {
  pattern: "mesh";
  opacity: number;
  accent: string;
  lensRadius: number;
  density: number;
  amplitude: number;
  speed: number;
  repel: number;
  count: number;
};

const defaultConfig: FieldCanvasConfig = {
  pattern: "mesh",
  opacity: 0.55,
  accent: "#bde85e",
  lensRadius: 160,
  density: 1.05,
  amplitude: 1,
  speed: 1,
  repel: 1,
  count: 1,
};

type FieldCanvasProps = {
  config?: Partial<FieldCanvasConfig>;
};

const bayerMatrix = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const smoothstep = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};

export const FieldCanvas = ({ config }: FieldCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const settings = { ...defaultConfig, ...config };

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame: number | null = null;

    let isIntersecting = false;
    let isPageVisible = !document.hidden;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let mouse = { x: -1000, y: -1000 };

    const spacing = 38 / settings.density;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      requestRender();
    };

    const getLens = (x: number, y: number) => {
      const dx = x - mouse.x;
      const dy = y - mouse.y;

      const distance = Math.sqrt(dx * dx + dy * dy);

      const influence = 1 - distance / settings.lensRadius;

      return smoothstep(influence);
    };

    const getHeight = (x: number, y: number, time: number) => {
      const wave1 = Math.sin(x * 0.006 + time * 1.0);

      const wave2 = Math.sin(y * 0.008 - time * 0.7);

      const wave3 = Math.sin((x + y) * 0.004 + time * 0.5);

      return wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2;
    };

    const getBayerThreshold = (x: number, y: number) => {
      return bayerMatrix[y % 4][x % 4] / 16;
    };

    const draw = (timestamp: number) => {
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);

      const time = reducedMotion.matches
        ? 0
        : timestamp * 0.00025 * settings.speed;

      const columns = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      const points = [];

      for (let row = 0; row < rows; row++) {
        const pointRow = [];

        for (let col = 0; col < columns; col++) {
          const x = col * spacing;
          const y = row * spacing;

          const dx = x - mouse.x;
          const dy = y - mouse.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          const lens = getLens(x, y);

          const heightField = getHeight(x, y, time);

          const push = lens * settings.repel * 22;

          const directionX = distance > 0 ? dx / distance : 0;
          const directionY = distance > 0 ? dy / distance : 0;

          const offsetX =
            heightField * settings.amplitude * 5 + directionX * push;

          const offsetY =
            heightField * settings.amplitude * 22 + directionY * push;

          const density = clamp(
            0.35 + ((heightField + 1) / 2) * 0.22 + lens * 0.55,
            0,
            1,
          );

          pointRow.push({
            x: x + offsetX,
            y: y + offsetY,
            lens,
            density,
          });
        }

        points.push(pointRow);
      }

      const basePath = new Path2D();
      const accentPath = new Path2D();

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const current = points[row][col];

          const addEdge = (next: typeof current) => {
            basePath.moveTo(current.x, current.y);
            basePath.lineTo(next.x, next.y);

            const localLens = (current.lens + next.lens) / 2;
            const localDensity = (current.density + next.density) / 2;

            if (localLens > 0.04) {
              const bayer = getBayerThreshold(col, row);

              const invertedThreshold = 1 - bayer;

              if (localDensity > invertedThreshold) {
                accentPath.moveTo(current.x, current.y);
                accentPath.lineTo(next.x, next.y);
              }
            }
          };

          if (col < columns - 1) {
            addEdge(points[row][col + 1]);
          }

          if (row < rows - 1) {
            addEdge(points[row + 1][col]);
          }
        }
      }

      // Malla base
      ctx.globalAlpha = settings.opacity * 0.22;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 0.7;
      ctx.shadowBlur = 0;
      ctx.stroke(basePath);

      // Líneas de acento alrededor del cursor
      ctx.globalAlpha = settings.opacity;
      ctx.strokeStyle = settings.accent;
      ctx.lineWidth = 1;
      ctx.shadowColor = settings.accent;
      ctx.shadowBlur = 12;
      ctx.stroke(accentPath);

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const canRender = () => isIntersecting && isPageVisible;

    const render = (timestamp: number) => {
      animationFrame = null;

      if (!canRender()) return;

      draw(timestamp);

      if (!reducedMotion.matches) {
        requestRender();
      }
    };

    function requestRender() {
      if (!canRender() || animationFrame !== null) return;

      animationFrame = requestAnimationFrame(render);
    }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;

      requestRender();
    };

    const handlePointerLeave = () => {
      mouse = { x: -1000, y: -1000 };
      requestRender();
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;

      if (canRender()) {
        requestRender();
      } else if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const handleMotionChange = () => {
      if (canRender()) {
        requestRender();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;

      if (canRender()) {
        requestRender();
      } else if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    });

    const resizeObserver = new ResizeObserver(resize);

    observer.observe(canvas);
    resizeObserver.observe(canvas);

    document.addEventListener("visibilitychange", handleVisibilityChange);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    window.addEventListener("pointerleave", handlePointerLeave);

    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      observer.disconnect();
      resizeObserver.disconnect();

      document.removeEventListener("visibilitychange", handleVisibilityChange);

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);

      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [
    settings.opacity,
    settings.accent,
    settings.lensRadius,
    settings.density,
    settings.amplitude,
    settings.speed,
    settings.repel,
    settings.count,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

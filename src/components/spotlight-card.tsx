import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "../lib/utils";

type SpotlightCardProps = HTMLAttributes<HTMLElement> & {
  theme?: "dark" | "light";
  spotlightColor?: string;
  intensity?: number;
  spotlightSize?: number;
  softness?: number;
  shape?: "circle" | "ellipse";
  borderGlow?: number;
  proximity?: number;
  smoothing?: number;
  grain?: number;
  ambient?: boolean;
  flare?: boolean;
};

export default function SpotlightCard({
  theme = "dark",
  spotlightColor = "#ffffff",
  intensity = 0.15,
  spotlightSize = 240,
  softness = 0.7,
  shape = "circle",
  borderGlow = 0.6,
  proximity = 80,
  smoothing = 0.3,
  grain = 0,
  ambient = false,
  flare = false,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...articleProps
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const latestPointer = useRef({ x: 0, y: 0, opacity: 0 });

  const setSpotlight = (event: PointerEvent<HTMLElement>, active: boolean) => {
    const card = event.currentTarget;
    if (!active || (event.pointerType !== "mouse" && event.pointerType !== "pen")) {
      card.style.setProperty("--spotlight-opacity", ambient ? String(intensity) : "0");
      card.dataset["spotlightActive"] = String(ambient);
      return;
    }

    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const edgeDistance = Math.min(x, y, bounds.width - x, bounds.height - y);
    const edgeStrength = proximity > 0 ? Math.min(1, edgeDistance / proximity) : 1;

    latestPointer.current = {
      x,
      y,
      opacity: intensity * (0.45 + edgeStrength * 0.55),
    };

    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      const target = cardRef.current;
      if (target) {
        target.style.setProperty("--spotlight-x", `${latestPointer.current.x}px`);
        target.style.setProperty("--spotlight-y", `${latestPointer.current.y}px`);
        target.style.setProperty("--spotlight-opacity", String(latestPointer.current.opacity));
        target.dataset["spotlightActive"] = "true";
      }
      frameRef.current = null;
    });
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    onPointerMove?.(event);
    setSpotlight(event, true);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    onPointerLeave?.(event);
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    setSpotlight(event, false);
  };

  const spotlightStyle = {
    ...style,
    "--spotlight-color": spotlightColor,
    "--spotlight-size": `${spotlightSize}px`,
    "--spotlight-shape": shape,
    "--spotlight-softness-stop": `${Math.min(1, Math.max(0.1, softness)) * 100}%`,
    "--spotlight-border-alpha": `${Math.min(1, Math.max(0, borderGlow)) * 100}%`,
    "--spotlight-opacity": ambient ? intensity : 0,
    "--spotlight-smoothing": `${Math.max(0, smoothing)}s`,
    "--spotlight-grain": grain,
  } as CSSProperties;

  return (
    <article
      {...articleProps}
      ref={cardRef}
      className={cn("spotlight-card", className)}
      data-spotlight-theme={theme}
      data-spotlight-active={ambient}
      data-spotlight-shape={shape}
      data-spotlight-flare={flare}
      style={spotlightStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </article>
  );
}

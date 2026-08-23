"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { profile } from "@/data/profile";

interface GraphNode {
  key: string;
  kind: "hub" | "leaf";
  categoryIndex: number;
  categoryLabel: string;
  name: string;
  note?: string;
  x: number;
  y: number;
  lines: string[];
  labelX: number;
  anchor: "start" | "middle" | "end";
  firstDy: number;
}

interface GraphEdge {
  key: string;
  categoryIndex: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface Layout {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

const LINE_HEIGHT = 12;

function wrapLabel(text: string): string[] {
  const maxChars = 15;
  const maxLines = 3;
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || candidate.length <= maxChars) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    const head = lines.slice(0, maxLines - 1);
    const tail = lines.slice(maxLines - 1).join(" ");
    const trimmed =
      tail.length > maxChars ? `${tail.slice(0, maxChars - 1)}…` : tail;
    return [...head, trimmed];
  }
  return lines;
}

function buildLayout(width: number, height: number): Layout {
  const cx = width / 2;
  const cy = height / 2;
  const scale = Math.min(1.15, Math.max(0.85, width / 720));
  const orbitX = 172 * scale;
  const orbitY = 106 * scale;
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  profile.skillCategories.forEach((category, categoryIndex) => {
    const angle =
      -Math.PI / 2 +
      (categoryIndex * 2 * Math.PI) / profile.skillCategories.length;
    const hubX = cx + Math.cos(angle) * orbitX;
    const hubY = cy + Math.sin(angle) * orbitY;

    nodes.push({
      key: `hub-${category.id}`,
      kind: "hub",
      categoryIndex,
      categoryLabel: category.label,
      name: category.label,
      x: hubX,
      y: hubY,
      lines: [],
      labelX: hubX,
      anchor: "middle",
      firstDy: 0,
    });

    const count = category.skills.length;
    category.skills.forEach((skill, skillIndex) => {
      const spread =
        count === 1
          ? 0
          : (skillIndex / (count - 1) - 0.5) * 2 * 0.55;
      const leafAngle = angle + spread;
      const radius = (82 + (skillIndex % 2) * 22) * scale;
      const x = hubX + Math.cos(leafAngle) * radius;
      const y = hubY + Math.sin(leafAngle) * radius * 0.92;
      const lines = wrapLabel(skill.name);
      const dx = Math.cos(leafAngle);
      const anchor =
        x < 115
          ? "start"
          : x > width - 115
            ? "end"
            : dx > 0.35
              ? "start"
              : dx < -0.35
                ? "end"
                : "middle";

      let firstDy: number;
      if (anchor === "middle") {
        firstDy =
          y < cy ? -(lines.length - 1) * LINE_HEIGHT - 6 : 16;
      } else {
        firstDy = 3 - ((lines.length - 1) * LINE_HEIGHT) / 2;
      }

      nodes.push({
        key: `leaf-${category.id}-${skill.name}`,
        kind: "leaf",
        categoryIndex,
        categoryLabel: category.label,
        name: skill.name,
        note: skill.note,
        x,
        y,
        lines,
        labelX: anchor === "start" ? x + 10 : anchor === "end" ? x - 10 : x,
        anchor,
        firstDy,
      });

      edges.push({
        key: `edge-${category.id}-${skill.name}`,
        categoryIndex,
        x1: hubX,
        y1: hubY,
        x2: x,
        y2: y,
      });
    });
  });

  return { nodes, edges };
}

export function SkillGraph() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0].contentRect;
      setSize({ w: rect.width, h: rect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const layout = useMemo(
    () => (size.w > 0 ? buildLayout(size.w, size.h) : null),
    [size]
  );

  const activeNode = layout
    ? layout.nodes.find((node) => node.key === activeKey) ?? null
    : null;

  const edgeState = (key: string, categoryIndex: number) => {
    if (!activeNode) return { opacity: 0.18, width: 1 } as const;
    if (activeNode.kind === "hub") {
      return categoryIndex === activeNode.categoryIndex
        ? ({ opacity: 0.9, width: 1.6 } as const)
        : ({ opacity: 0.05, width: 1 } as const);
    }
    const activeEdgeKey = activeNode.key.replace(/^leaf-/, "edge-");
    return key === activeEdgeKey
      ? ({ opacity: 0.9, width: 1.6 } as const)
      : ({ opacity: 0.05, width: 1 } as const);
  };

  const nodeOpacity = (node: GraphNode) => {
    if (!activeNode || node.key === activeKey) return 1;
    if (
      activeNode.kind === "leaf" &&
      node.kind === "hub" &&
      node.categoryIndex === activeNode.categoryIndex
    ) {
      return 1;
    }
    if (
      activeNode.kind === "hub" &&
      node.categoryIndex === activeNode.categoryIndex
    ) {
      return 1;
    }
    return 0.25;
  };

  const selectNode = (key: string) => {
    setActiveKey(key);
  };

  const togglePin = (key: string) => {
    if (pinned && activeKey === key) {
      setPinned(false);
      setActiveKey(null);
    } else {
      setPinned(true);
      setActiveKey(key);
    }
  };

  const clearActive = () => {
    if (!pinned) setActiveKey(null);
  };

  const handleBackgroundClick = () => {
    setPinned(false);
    setActiveKey(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      setPinned(false);
      setActiveKey(null);
    }
  };

  let renderIndex = 0;

  return (
    <div
      ref={wrapperRef}
      className="relative h-[560px] w-full select-none"
      onKeyDown={handleKeyDown}
    >
      {layout && (
        <>
          <svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${size.w} ${size.h}`}
            onMouseLeave={clearActive}
            onClick={handleBackgroundClick}
            aria-hidden="true"
          >
            <circle
              cx={size.w / 2}
              cy={size.h / 2}
              r={orbitRadius(size)}
              className="fill-none stroke-line/70"
              strokeDasharray="3 6"
            />
            <g>
              {layout.edges.map((edge) => {
                const state = edgeState(edge.key, edge.categoryIndex);
                return (
                  <line
                    key={edge.key}
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    className="stroke-signal motion-safe:transition-all duration-300"
                    style={{
                      strokeOpacity: mounted ? state.opacity : 0,
                      strokeWidth: state.width,
                      transitionDelay: reducedMotion
                        ? undefined
                        : `${renderIndex++ * 20}ms`,
                    }}
                  />
                );
              })}
            </g>

            <g>
              {layout.nodes.map((node) => {
                const isActive = node.key === activeKey;
                const opacity = mounted ? nodeOpacity(node) : 0;
                const interactiveProps = {
                  tabIndex: 0,
                  onFocus: () => selectNode(node.key),
                  onBlur: clearActive,
                  onPointerEnter: () => selectNode(node.key),
                  onClick: (event: React.MouseEvent) => {
                    event.stopPropagation();
                    togglePin(node.key);
                  },
                  style: {
                    opacity,
                    cursor: "pointer",
                    transitionDelay: reducedMotion
                      ? undefined
                      : `${renderIndex++ * 30}ms`,
                  },
                  className:
                    "motion-safe:transition-opacity duration-300 outline-none",
                };

                if (node.kind === "hub") {
                  const labelWidth = node.name.length * 7.4 + 28;
                  return (
                    <g key={node.key} {...interactiveProps}>
                      <rect
                        x={node.x - labelWidth / 2}
                        y={node.y - 17}
                        width={labelWidth}
                        height={34}
                        rx={17}
                        className={
                          isActive
                            ? "fill-surface stroke-signal"
                            : "fill-surface stroke-signal/45"
                        }
                        strokeWidth={isActive ? 1.8 : 1.2}
                      />
                      <text
                        x={node.x}
                        y={node.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="fill-ink text-[12.5px] font-semibold"
                      >
                        {node.name}
                      </text>
                    </g>
                  );
                }

                return (
                  <g key={node.key} {...interactiveProps}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={14}
                      className="fill-transparent"
                    />
                    {isActive && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={10}
                        className="fill-signal/20"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isActive ? 5.5 : 4.5}
                      className="stroke-background"
                      strokeWidth={1.5}
                      style={{
                        fill: "rgb(var(--c-signal) / 0.75)",
                      }}
                    />
                    <text
                      x={node.labelX}
                      y={node.y}
                      textAnchor={node.anchor}
                      className="fill-ink-muted text-[10px] font-mono"
                    >
                      {node.lines.map((line, lineIndex) => (
                        <tspan
                          key={lineIndex}
                          x={node.labelX}
                          dy={
                            lineIndex === 0
                              ? node.firstDy
                              : LINE_HEIGHT
                          }
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {activeNode && (
            <div
              className="pointer-events-none absolute z-10 w-60 rounded-lg border border-line bg-surface p-3 shadow-lg"
              style={{
                left: Math.min(Math.max(activeNode.x, 120), size.w - 120),
                top: activeNode.y < 130 ? activeNode.y + 18 : activeNode.y - 14,
                transform:
                  activeNode.y < 130
                    ? "translate(-50%, 0)"
                    : "translate(-50%, -100%)",
              }}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-signal">
                {activeNode.kind === "hub"
                  ? `Hub · ${
                      profile.skillCategories[activeNode.categoryIndex].skills.length
                    } skills`
                  : activeNode.categoryLabel}
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                {activeNode.name}
              </p>
              {activeNode.note && (
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {activeNode.note}
                </p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function orbitRadius(size: { w: number; h: number }) {
  return Math.min(size.h * 0.44, size.w * 0.36);
}

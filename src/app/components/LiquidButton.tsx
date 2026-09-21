import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

const messagePaths = {
  lineOne: "M5.5124 7.49984C5.5124 7.12704 5.8146 6.82484 6.1874 6.82484H11.8124C12.1852 6.82484 12.4874 7.12704 12.4874 7.49984C12.4874 7.87263 12.1852 8.17483 11.8124 8.17483H6.1874C5.8146 8.17483 5.5124 7.87263 5.5124 7.49984Z",
  bubble: "M9.00014 1.76241C5.00299 1.76241 1.76267 5.00275 1.76267 8.99991C1.76267 12.9971 5.00299 16.2374 9.00014 16.2374C10.1539 16.2374 11.2462 15.967 12.2155 15.4856L13.5748 15.8563C13.8824 15.9402 14.1569 16.0151 14.3823 16.0549C14.6107 16.0952 14.9003 16.1227 15.1895 16.0123C15.5684 15.8676 15.8678 15.5682 16.0125 15.1893C16.1229 14.9 16.0954 14.6105 16.0551 14.3821C16.0153 14.1567 15.9404 13.8823 15.8565 13.5747L15.4858 12.2153C15.9672 11.246 16.2376 10.1537 16.2376 8.99991C16.2376 5.00275 12.9973 1.76241 9.00014 1.76241ZM3.11271 8.99998C3.11271 5.7484 5.74862 3.11248 9.00018 3.11248C12.2517 3.11248 14.8877 5.7484 14.8877 8.99998C14.8877 10.0209 14.6284 10.9793 14.1725 11.8149C14.089 11.968 14.068 12.1475 14.1139 12.3157L14.7536 14.6613C14.7588 14.6805 14.7572 14.6923 14.7549 14.7005C14.7519 14.7108 14.7454 14.723 14.7343 14.7341C14.7231 14.7452 14.711 14.7518 14.7007 14.7547C14.6924 14.757 14.6807 14.7586 14.6615 14.7534L12.3159 14.1137C12.1477 14.0678 11.9682 14.0888 11.8151 14.1724C10.9795 14.6282 10.0211 14.8875 9.00018 14.8875C5.74862 14.8875 3.11271 12.2516 3.11271 8.99998Z",
  lineTwo: "M5.5124 10.4998C5.5124 10.127 5.8146 9.82484 6.1874 9.82484H9.56239C9.93518 9.82484 10.2374 10.127 10.2374 10.4998C10.2374 10.8726 9.93518 11.1748 9.56239 11.1748H6.1874C5.8146 11.1748 5.5124 10.8726 5.5124 10.4998Z",
};

export interface LiquidLayer {
  id: string;
  name: string;
  visible: boolean;
  position: { top: number; right: number; bottom: number; left: number };
  borderRadius: number;
  background?: string;
  mixBlendMode?: CSSProperties["mixBlendMode"];
  boxShadow?: string;
}

export type GlassMode = "light" | "dark";

// Chromium currently falls back from `plus-darker` to `normal`. This tint is
// pre-composited against the fixed BaseWhite + Layer 0 backdrop so Layer 1's
// supported `plus-lighter` produces the same yellow as WebKit/Figma.
const supportsPlusDarker = typeof CSS !== "undefined" && CSS.supports("mix-blend-mode", "plus-darker");
const prominentTint = supportsPlusDarker
  ? { background: "#FFDD32", mixBlendMode: "plus-darker" as const }
  : { background: "#C9A700", mixBlendMode: "normal" as const };

export const defaultLayers: LiquidLayer[] = [
  {
    id: "layer0", name: "Layer 0", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(255,255,255,0.4)",
    boxShadow: "0px 8px 15px rgba(0,0,0,0.02), 1.25px 0px 0px -0.75px rgba(31,26,26,0.27), 0px 0px 0px 0.5px rgba(37,31,31,0.18)",
  },
  {
    id: "layer0b", name: "Layer 1 — black overlay", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(0,0,0,0.21)",
  },
  {
    id: "layer1a", name: "Layer 2 — plus-lighter", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(68,68,68,0.6)", mixBlendMode: "plus-lighter",
  },
  {
    id: "layer1b", name: "Layer 3 — luminosity", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(248,248,248,0.05)", mixBlendMode: "luminosity",
  },
  {
    id: "layer1c", name: "Layer 2 — inset shadows", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    boxShadow: "inset 0px -0.45px 0px rgba(255,255,255,0.24), inset 0px -7px 5.4px rgba(255,255,255,0.01), inset 0px -4px 8px rgba(255,255,255,0.2), inset 0px 1px 0.5px rgba(255,255,255,0.13)",
  },
];

export const darkDefaultLayers: LiquidLayer[] = [
  {
    id: "layer0", name: "Layer 0", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(0,0,0,0.09)",
    boxShadow: "0px 8px 15px rgba(0,0,0,0.02), -1.25px 0px 0px -0.75px rgba(56,56,56,0.3), 1.25px 0px 0px -0.75px rgba(56,56,56,0.43), 0px 0px 0px 0.5px rgba(58,53,53,0.35)",
  },
  {
    id: "layer1", name: "Layer 1 — plus-lighter", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "linear-gradient(180deg, rgba(0,0,0,0.258) 0%, rgba(56,56,56,0.216) 100%)",
    mixBlendMode: "plus-lighter",
    boxShadow: "inset 0px 1px 1px rgba(255,255,255,0.26), inset 0px 0px 0px 0.75px rgba(255,255,255,0.04), inset 0px -1px 0px rgba(255,255,255,0.08)",
  },
];

export const prominentLayers: LiquidLayer[] = [
  {
    id: "basewhite", name: "BaseWhite", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "#FFFFFF",
    boxShadow: "0px 8px 15px rgba(0,0,0,0.02), -1.25px 0px 0px -0.75px #BABABA, 1.25px 0px 0px -0.75px #BABABA, 0px 0px 0px 0.5px #E8E8E8",
  },
  {
    id: "layer0", name: "Layer 0", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(0,0,0,0.21)",
  },
  {
    id: "tint", name: "Tint", visible: true,
    position: { top: -1, right: -1, bottom: -1, left: -1 }, borderRadius: 1000,
    ...prominentTint,
  },
  {
    id: "layer1", name: "Layer 1", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(68,68,68,0.6)", mixBlendMode: "plus-lighter",
    boxShadow: "inset 0px -1px 0.5px rgba(255,255,255,0.2), inset 0px 1px 0.5px rgba(255,255,255,0.2)",
  },
  {
    id: "layer2", name: "Layer 2", visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 }, borderRadius: 1000,
    background: "rgba(248,248,248,0.05)", mixBlendMode: "luminosity",
  },
];

export function LiquidGlass({ layers, mode = "light", className = "relative w-12 h-12", borderRadius = 10 }: {
  layers?: LiquidLayer[];
  mode?: GlassMode;
  className?: string;
  borderRadius?: number;
}) {
  const resolvedLayers = layers ?? (mode === "dark" ? darkDefaultLayers : defaultLayers);

  return (
    <div className={className} style={{ borderRadius }}>
      <div className="absolute inset-0 backdrop-blur-[5px]" style={{ borderRadius }}>
        {resolvedLayers.filter(({ visible }) => visible).map((layer) => (
          <div key={layer.id} className="absolute" style={{ ...layer.position, borderRadius: layer.borderRadius, background: layer.background, mixBlendMode: layer.mixBlendMode, boxShadow: layer.boxShadow }} />
        ))}
      </div>
    </div>
  );
}

function MessageIcon({ color }: { color: string }) {
  return <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0"><path d={messagePaths.lineOne} fill={color} /><path d={messagePaths.lineTwo} fill={color} /><path clipRule="evenodd" d={messagePaths.bubble} fill={color} fillRule="evenodd" /></svg>;
}

export interface LiquidButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  mode?: GlassMode;
  prominent?: boolean;
  layers?: LiquidLayer[];
  leadingIcon?: ReactNode;
}

export function LiquidButton({ mode = "light", prominent = false, layers, leadingIcon, children = "Get in touch", className = "", style, ...props }: LiquidButtonProps) {
  // Figma Section 2: prominent uses the same tinted material in both modes;
  // secondary dark keeps the light text treatment from the dark glass CSS.
  const contentColor = prominent || mode === "light" ? "#0C0A09" : "#FBFAF9";
  const resolvedLayers = layers ?? (prominent ? prominentLayers : mode === "dark" ? darkDefaultLayers : defaultLayers);
  const renderedIcon = prominent ? leadingIcon : (leadingIcon ?? <MessageIcon color={contentColor} />);

  return (
    <button
      {...props}
      className={`relative inline-flex items-center justify-center overflow-visible select-none cursor-pointer active:scale-90 transition-transform duration-150 border-0 bg-transparent outline-none isolate ${prominent ? "px-3" : "pl-3 pr-2.5"} ${className}`}
      style={{ height: 36, borderRadius: 18.72, ...style }}
    >
      <LiquidGlass layers={resolvedLayers} className="absolute inset-0" borderRadius={18.72} />
      <span className="relative z-10 flex items-center gap-1.5">
        {renderedIcon}
        <span className="whitespace-nowrap" style={{ fontFamily: "'Google Sans Flex', 'Pretendard JP', sans-serif", fontFeatureSettings: '"ss10"', fontStyle: "normal", fontWeight: 500, fontSize: 14, lineHeight: "14px", color: contentColor }}>{children}</span>
      </span>
    </button>
  );
}

export default LiquidButton;

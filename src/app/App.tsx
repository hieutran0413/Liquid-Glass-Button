import { useState } from "react";
import svgPaths from "@/imports/ButtonButton/svg-yfrcug2xuk";

// ─── Types ────────────────────────────────────

interface LayerSpec {
  id: string;
  name: string;
  visible: boolean;
  position: { top: number; right: number; bottom: number; left: number };
  borderRadius: number;
  background?: string;
  mixBlendMode?: string;
  boxShadow?: string;
}

// ─── Default layer specs ──────────────────────

const defaultProminentFalseLayers: LayerSpec[] = [
  {
    id: "layer0",
    name: "Layer 0",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    background: "linear-gradient(0deg, rgba(0,0,0,0.21), rgba(0,0,0,0.21)), #FFFFFF",
    boxShadow: "0px 8px 15px rgba(0,0,0,0.02), -1.25px 0px 0px -0.75px #BABABA, 1.25px 0px 0px -0.75px #BABABA, 0px 0px 0px 0.5px #E8E8E8",
  },
  {
    id: "layer1a",
    name: "Layer 1 — plus-lighter",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    background: "rgba(68,68,68,0.6)",
    mixBlendMode: "plus-lighter",
  },
  {
    id: "layer1b",
    name: "Layer 1 — luminosity",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    background: "rgba(248,248,248,0.05)",
    mixBlendMode: "luminosity",
  },
  {
    id: "layer1c",
    name: "Layer 1 — inset shadows",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    boxShadow: "inset 0px -7px 5.4px rgba(255,255,255,0.21), inset 0px -4px 8px rgba(255,255,255,0.76), inset 0px 1px 0.5px #FFFFFF",
  },
];

const defaultProminentTrueLayers: LayerSpec[] = [
  {
    id: "basewhite",
    name: "BaseWhite",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    background: "#FFFFFF",
    boxShadow: "0px 8px 15px rgba(0,0,0,0.02), -1.25px 0px 0px -0.75px #BABABA, 1.25px 0px 0px -0.75px #BABABA, 0px 0px 0px 0.5px #E8E8E8",
  },
  {
    id: "layer0",
    name: "Layer 0",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    background: "rgba(0,0,0,0.21)",
  },
  {
    id: "tint",
    name: "Tint",
    visible: true,
    position: { top: -1, right: -1, bottom: -1, left: -1 },
    borderRadius: 1000,
    background: "#FF2F00",
    mixBlendMode: "plus-darker",
  },
  {
    id: "layer1",
    name: "Layer 1",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    background: "rgba(68,68,68,0.6)",
    mixBlendMode: "lighten",
    boxShadow: "inset 0px -1px 0.5px rgba(255,255,255,0.2), inset 0px 1px 0.5px rgba(255,255,255,0.2)",
  },
  {
    id: "layer2",
    name: "Layer 2",
    visible: true,
    position: { top: 0, right: 0, bottom: 0, left: 0 },
    borderRadius: 1000,
    background: "rgba(248,248,248,0.05)",
    mixBlendMode: "luminosity",
  },
];

// ─── Glass Material ───────────────────────────
// className controls outer size; default 48×48.
// Pass className="absolute inset-0" to fill a parent.

function GlassMaterial({ layers, className = "relative w-12 h-12", borderRadius = 10 }: {
  layers: LayerSpec[];
  className?: string;
  borderRadius?: number;
}) {
  return (
    <div className={className} style={{ borderRadius }}>
      <div className="absolute inset-0 backdrop-blur-[3px]" style={{ borderRadius }}>
        {layers.filter(l => l.visible).map(layer => (
          <div
            key={layer.id}
            className="absolute"
            style={{
              top: layer.position.top,
              right: layer.position.right,
              bottom: layer.position.bottom,
              left: layer.position.left,
              borderRadius: layer.borderRadius,
              background: layer.background,
              mixBlendMode: layer.mixBlendMode as any,
              boxShadow: layer.boxShadow,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Message icon ─────────────────────────────

function MessageIcon({ color = "#FF2F00" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
      <path d={svgPaths.p1dc68380} fill={color} />
      <path d={svgPaths.p318b2500} fill={color} />
      <path clipRule="evenodd" d={svgPaths.p24620b80} fill={color} fillRule="evenodd" />
    </svg>
  );
}

// ─── Button ───────────────────────────────────

function GlassButton({ layers, prominent = false }: { layers: LayerSpec[]; prominent?: boolean }) {
  return (
    <button
      className="relative inline-flex items-center justify-center px-5 py-[9px] rounded-[10px] select-none cursor-pointer active:scale-90 transition-transform duration-150 border-0 bg-transparent outline-none isolate"
      style={{ height: 40 }}
    >
      {/* Glass Material background */}
      <GlassMaterial layers={layers} className="absolute inset-0" borderRadius={10} />
      {/* Content */}
      <div className="relative z-10 flex flex-row items-center gap-[5px]">
        <MessageIcon color={prominent ? "#ffffff" : "#FF2F00"} />
        <span
          className="whitespace-nowrap"
          style={{
            fontFamily: "'Pretendard JP', sans-serif",
            fontFeatureSettings: '"ss10"',
            fontStyle: "normal",
            fontWeight: prominent ? 600 : 500,
            fontSize: prominent ? 16 : 15,
            lineHeight: prominent ? "24px" : "22px",
            color: prominent ? "#FFFFFF" : "rgba(46,47,51,0.88)",
          }}
        >
          Get in touch
        </span>
      </div>
    </button>
  );
}

// ─── UI helpers ───────────────────────────────

function PanelLabel({ children }: { children: React.ReactNode }) {
  return <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider">{children}</span>;
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1">
      <PanelLabel>{label}</PanelLabel>
      <textarea
        className="w-full text-[11px] rounded-md px-2 py-1.5 resize-none border-0 outline-none focus:ring-1 focus:ring-white/20"
        style={{ fontFamily: "ui-monospace, monospace", background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.8)", minHeight: 32, lineHeight: 1.5 }}
        rows={value.includes(",") ? 3 : 1}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

const blendModes = [
  "normal", "multiply", "screen", "overlay", "darken", "lighten",
  "color-dodge", "color-burn", "hard-light", "soft-light", "difference",
  "exclusion", "hue", "saturation", "color", "luminosity",
  "plus-lighter", "plus-darker",
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium tracking-wide uppercase bg-black/5 text-black/40">
      {children}
    </span>
  );
}

// ─── App ──────────────────────────────────────

export default function App() {
  const [view, setView] = useState<"inspector" | "showcase">("showcase");
  const [prominent, setProminent] = useState(false);
  const [falseLayers, setFalseLayers] = useState(defaultProminentFalseLayers);
  const [trueLayers, setTrueLayers] = useState(defaultProminentTrueLayers);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const layers = prominent ? trueLayers : falseLayers;
  const setLayers = prominent ? setTrueLayers : setFalseLayers;
  const selected = layers.find(l => l.id === selectedId) ?? null;

  function updateLayer(id: string, patch: Partial<LayerSpec>) {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, ...patch } : l));
  }
  function toggleVisible(id: string) {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  }

  // ── Showcase view ──────────────────────────
  if (view === "showcase") {
    return (
      <div className="size-full flex flex-col bg-[#dcdcdc] overflow-auto" style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        {/* Toolbar */}
        <div className="flex items-center justify-between px-5 py-3 bg-white/60 border-b border-black/8 backdrop-blur-sm sticky top-0 z-10">
          <p className="text-[13px] font-semibold text-black/70">Component Set</p>
          <button
            onClick={() => setView("inspector")}
            className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-lg border border-black/10 text-black/50 hover:text-black/80 hover:border-black/20 transition-colors bg-white/60"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="1" width="4" height="10" rx="1" fill="currentColor" opacity="0.5"/><rect x="7" y="1" width="4" height="10" rx="1" fill="currentColor"/></svg>
            Inspector
          </button>
        </div>

        <div className="flex flex-col gap-10 px-10 py-10">

          {/* ── Glass Material ── */}
          <div>
            <p className="text-[11px] font-semibold text-black/40 uppercase tracking-widest mb-4">Glass Material / Regular / Small</p>
            <div className="flex flex-row gap-5 flex-wrap">
              {[false, true].map(p => (
                <div key={String(p)} className="flex flex-col rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.6)", boxShadow: "0 1px 0 rgba(255,255,255,0.8) inset, 0 2px 12px rgba(0,0,0,0.07)", backdropFilter: "blur(12px)", width: 260 }}>
                  <div className="flex items-center justify-center h-36 bg-[#e8e8e8]">
                    <GlassMaterial layers={p ? trueLayers : falseLayers} />
                  </div>
                  <div className="flex flex-col gap-3 px-4 py-4">
                    <div>
                      <p className="text-[13px] font-semibold text-black/80">Glass Material</p>
                      <p className="text-[11px] text-black/40">Regular · Small</p>
                    </div>
                    <div className="w-full h-px bg-black/6" />
                    <div className="flex flex-wrap gap-1.5">
                      <Tag>Mode=Light</Tag><Tag>Active=True</Tag><Tag>Prominent={p ? "True" : "False"}</Tag>
                    </div>
                    <div className="flex flex-col gap-1 text-[11px] text-black/50">
                      <div className="flex justify-between"><span>Size</span><span className="font-medium text-black/70">48 × 48</span></div>
                      <div className="flex justify-between"><span>Radius</span><span className="font-medium text-black/70">1000px</span></div>
                      <div className="flex justify-between"><span>Blur</span><span className="font-medium text-black/70">3px</span></div>
                      <div className="flex justify-between"><span>Layers</span><span className="font-medium text-black/70">{p ? "BaseWhite · L0 · Tint · L1 · L2" : "L0 · L1"}</span></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Button ── */}
          <div>
            <p className="text-[11px] font-semibold text-black/40 uppercase tracking-widest mb-4">Button / Regular / Small</p>
            <div className="flex flex-row gap-5 flex-wrap">
              {[false, true].map(p => (
                <div key={String(p)} className="flex flex-col rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.6)", boxShadow: "0 1px 0 rgba(255,255,255,0.8) inset, 0 2px 12px rgba(0,0,0,0.07)", backdropFilter: "blur(12px)", width: 260 }}>
                  <div className="flex items-center justify-center h-36 bg-[#e8e8e8]">
                    <GlassButton layers={p ? trueLayers : falseLayers} prominent={p} />
                  </div>
                  <div className="flex flex-col gap-3 px-4 py-4">
                    <div>
                      <p className="text-[13px] font-semibold text-black/80">Button</p>
                      <p className="text-[11px] text-black/40">Regular · Small</p>
                    </div>
                    <div className="w-full h-px bg-black/6" />
                    <div className="flex flex-wrap gap-1.5">
                      <Tag>Mode=Light</Tag><Tag>Active=True</Tag><Tag>Prominent={p ? "True" : "False"}</Tag>
                    </div>
                    <div className="flex flex-col gap-1 text-[11px] text-black/50">
                      <div className="flex justify-between"><span>Size</span><span className="font-medium text-black/70">146 × 40</span></div>
                      <div className="flex justify-between"><span>Radius</span><span className="font-medium text-black/70">10px</span></div>
                      <div className="flex justify-between"><span>Padding</span><span className="font-medium text-black/70">9px 20px</span></div>
                      <div className="flex justify-between"><span>Material</span><span className="font-medium text-black/70">Glass / Regular / Small</span></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ── Inspector view ─────────────────────────
  return (
    <div className="size-full flex bg-[#1c1c1e] text-white overflow-hidden" style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>

      {/* Left — Layer panel */}
      <div className="flex flex-col w-52 border-r border-white/10 shrink-0">
        <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <p className="text-[11px] font-semibold text-white/60 uppercase tracking-wider">Layers</p>
          <button
            onClick={() => setView("showcase")}
            className="flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded border border-white/10 text-white/40 hover:text-white/70 transition-colors"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><rect x="0.5" y="0.5" width="3.5" height="9" rx="0.5" fill="currentColor" opacity="0.4"/><rect x="6" y="0.5" width="3.5" height="4" rx="0.5" fill="currentColor"/><rect x="6" y="5.5" width="3.5" height="4" rx="0.5" fill="currentColor" opacity="0.6"/></svg>
            Showcase
          </button>
        </div>

        {/* Variant toggle */}
        <div className="flex mx-3 mt-3 mb-1 rounded-lg overflow-hidden border border-white/10">
          {[false, true].map(p => (
            <button key={String(p)} onClick={() => { setProminent(p); setSelectedId(null); }}
              className="flex-1 text-[11px] py-1.5 font-medium transition-colors"
              style={{ background: prominent === p ? "rgba(255,255,255,0.12)" : "transparent", color: prominent === p ? "white" : "rgba(255,255,255,0.4)" }}
            >
              {p ? "Prominent" : "Default"}
            </button>
          ))}
        </div>

        {/* Layer list */}
        <div className="flex flex-col py-2 flex-1 overflow-y-auto">
          {[...layers].reverse().map(layer => (
            <div key={layer.id} onClick={() => setSelectedId(layer.id === selectedId ? null : layer.id)}
              className="flex items-center gap-2 px-3 py-2 cursor-pointer"
              style={{ background: selectedId === layer.id ? "rgba(255,255,255,0.1)" : "transparent" }}
            >
              <button onClick={e => { e.stopPropagation(); toggleVisible(layer.id); }} className="shrink-0 w-4 h-4 flex items-center justify-center opacity-60 hover:opacity-100">
                {layer.visible
                  ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2C3 2 1 6 1 6s2 4 5 4 5-4 5-4-2-4-5-4z" stroke="white" strokeWidth="1" fill="none"/><circle cx="6" cy="6" r="1.5" fill="white"/></svg>
                  : <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M6 2C3 2 1 6 1 6s2 4 5 4 5-4 5-4-2-4-5-4z" stroke="white" strokeWidth="1" strokeOpacity="0.4" fill="none"/></svg>
                }
              </button>
              <div className="shrink-0 w-3 h-3 rounded-sm border border-white/20"
                style={{ background: layer.background?.startsWith("rgba") || layer.background?.startsWith("#") ? layer.background : "rgba(255,255,255,0.2)" }}
              />
              <span className="text-[12px] truncate" style={{ color: layer.visible ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.3)" }}>
                {layer.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Center — Preview */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 bg-[#e8e8e8]">
        <div className="flex flex-col items-center gap-2">
          <p className="text-[10px] font-medium text-black/30 uppercase tracking-widest">Material</p>
          <GlassMaterial layers={layers} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-[10px] font-medium text-black/30 uppercase tracking-widest">Button</p>
          <GlassButton layers={layers} prominent={prominent} />
        </div>
        <div className="flex gap-1.5">
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-black/10 text-black/50">Mode=Light</span>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-black/10 text-black/50">Active=True</span>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-black/10 text-black/50">Prominent={prominent ? "True" : "False"}</span>
        </div>
      </div>

      {/* Right — Specs panel */}
      <div className="flex flex-col w-64 border-l border-white/10 shrink-0">
        <div className="px-4 py-3 border-b border-white/10">
          <p className="text-[11px] font-semibold text-white/60 uppercase tracking-wider">{selected ? selected.name : "Specs"}</p>
        </div>

        {selected ? (
          <div className="flex flex-col gap-4 px-4 py-4 overflow-y-auto flex-1">
            {/* Position */}
            <div className="flex flex-col gap-2">
              <PanelLabel>Position (T / R / B / L)</PanelLabel>
              <div className="grid grid-cols-4 gap-1">
                {(["top","right","bottom","left"] as const).map(side => (
                  <div key={side} className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-white/30 text-center uppercase">{side[0]}</span>
                    <input type="number"
                      className="w-full text-[11px] text-center rounded px-1 py-1 border-0 outline-none"
                      style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.8)", fontFamily: "ui-monospace, monospace" }}
                      value={selected.position[side]}
                      onChange={e => updateLayer(selected.id, { position: { ...selected.position, [side]: Number(e.target.value) } })}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full h-px bg-white/8" />

            {/* Border radius */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <PanelLabel>Border Radius</PanelLabel>
                <span className="text-[11px] text-white/50" style={{ fontFamily: "ui-monospace, monospace" }}>{selected.borderRadius}px</span>
              </div>
              <input type="range" min={0} max={1000} step={1} className="w-full accent-white/60"
                value={selected.borderRadius}
                onChange={e => updateLayer(selected.id, { borderRadius: Number(e.target.value) })}
              />
            </div>

            <div className="w-full h-px bg-white/8" />

            {selected.background !== undefined && (
              <Field label="Background" value={selected.background} onChange={v => updateLayer(selected.id, { background: v })} />
            )}

            {selected.mixBlendMode !== undefined && (
              <div className="flex flex-col gap-1.5">
                <PanelLabel>Mix Blend Mode</PanelLabel>
                <select className="text-[11px] rounded-md px-2 py-1.5 border-0 outline-none"
                  style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.8)" }}
                  value={selected.mixBlendMode}
                  onChange={e => updateLayer(selected.id, { mixBlendMode: e.target.value })}
                >
                  {blendModes.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            )}

            {selected.boxShadow !== undefined && (
              <Field label="Box Shadow" value={selected.boxShadow} onChange={v => updateLayer(selected.id, { boxShadow: v })} />
            )}

            <button
              onClick={() => {
                const def = (prominent ? defaultProminentTrueLayers : defaultProminentFalseLayers).find(l => l.id === selected.id);
                if (def) updateLayer(selected.id, def);
              }}
              className="mt-auto text-[11px] py-2 rounded-lg border border-white/10 text-white/40 hover:text-white/70 hover:border-white/20 transition-colors"
            >
              Reset layer
            </button>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-[12px] text-white/25 text-center px-6">Select a layer to inspect and edit its specs</p>
          </div>
        )}
      </div>

    </div>
  );
}

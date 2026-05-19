import { useState, useEffect, useRef } from "react";

const PLANETS = [
  {
    id: "sun",
    name: "Sun",
    subtitle: "Our Star",
    distance: "0 km",
    diameter: "1,392,700 km",
    color1: "#FFD700",
    color2: "#FF6B00",
    color3: "#FF4500",
    ringColor: null,
    size: 90,
    orbitDuration: null,
    glowColor: "255, 165, 0",
    facts: [
      { label: "Type", value: "G-type main-sequence star" },
      { label: "Age", value: "4.6 billion years" },
      { label: "Surface Temp", value: "5,500 °C" },
      { label: "Core Temp", value: "15,000,000 °C" },
      { label: "Mass", value: "333,000× Earth" },
      { label: "Light to Earth", value: "8 min 20 sec" },
    ],
    description: "The Sun contains 99.86% of all mass in the solar system. Its gravity holds everything together — from the innermost Mercury to the distant Oort Cloud.",
    emoji: "☀️",
  },
  {
    id: "mercury",
    name: "Mercury",
    subtitle: "The Swift Planet",
    distance: "77.3M km from Sun",
    diameter: "4,879 km",
    color1: "#B5B5B5",
    color2: "#8C7B6E",
    color3: "#6E6058",
    ringColor: null,
    size: 28,
    orbitDuration: "88 Earth days",
    glowColor: "181, 181, 181",
    facts: [
      { label: "Orbit Period", value: "88 Earth days" },
      { label: "Day Length", value: "59 Earth days" },
      { label: "Moons", value: "0" },
      { label: "Min Temp", value: "-180 °C" },
      { label: "Max Temp", value: "+430 °C" },
      { label: "Gravity", value: "3.7 m/s²" },
    ],
    description: "Mercury has extreme temperature swings — from -180°C at night to +430°C during the day. Despite being closest to the Sun, it's not the hottest planet.",
    emoji: "🪨",
  },
  {
    id: "venus",
    name: "Venus",
    subtitle: "Earth's Twin",
    distance: "38.2M km from Sun",
    diameter: "12,104 km",
    color1: "#E8C876",
    color2: "#C8973E",
    color3: "#A87830",
    ringColor: null,
    size: 42,
    orbitDuration: "225 Earth days",
    glowColor: "232, 200, 118",
    facts: [
      { label: "Orbit Period", value: "225 Earth days" },
      { label: "Day Length", value: "243 Earth days" },
      { label: "Moons", value: "0" },
      { label: "Surface Temp", value: "+465 °C" },
      { label: "Atmosphere", value: "96% CO₂" },
      { label: "Pressure", value: "92× Earth" },
    ],
    description: "Venus rotates backwards and so slowly that a day on Venus is longer than its year. The runaway greenhouse effect makes it the hottest planet in the solar system.",
    emoji: "🌟",
  },
  {
    id: "earth",
    name: "Earth",
    subtitle: "Our Home",
    distance: "149.6M km from Sun",
    diameter: "12,742 km",
    color1: "#4B9CD3",
    color2: "#2E7D32",
    color3: "#1565C0",
    ringColor: null,
    size: 44,
    orbitDuration: "365.25 days",
    glowColor: "75, 156, 211",
    facts: [
      { label: "Orbit Period", value: "365.25 days" },
      { label: "Day Length", value: "24 hours" },
      { label: "Moons", value: "1 (Luna)" },
      { label: "Surface Temp", value: "Avg +15 °C" },
      { label: "Atmosphere", value: "78% Nitrogen" },
      { label: "Water", value: "71% of surface" },
    ],
    description: "Earth is the only known planet with life. Its liquid water, protective magnetic field, and just-right distance from the Sun created perfect conditions for billions of years of evolution.",
    emoji: "🌍",
  },
  {
    id: "mars",
    name: "Mars",
    subtitle: "The Red Planet",
    distance: "225M km from Sun",
    diameter: "6,779 km",
    color1: "#C1440E",
    color2: "#8B2500",
    color3: "#E87040",
    ringColor: null,
    size: 36,
    orbitDuration: "687 Earth days",
    glowColor: "193, 68, 14",
    facts: [
      { label: "Orbit Period", value: "687 Earth days" },
      { label: "Day Length", value: "24h 37m" },
      { label: "Moons", value: "2 (Phobos & Deimos)" },
      { label: "Surface Temp", value: "Avg -63 °C" },
      { label: "Tallest Mountain", value: "Olympus Mons 21 km" },
      { label: "Gravity", value: "38% of Earth" },
    ],
    description: "Mars hosts Olympus Mons — the largest volcano in the solar system, three times taller than Everest. Evidence suggests ancient rivers and oceans once flowed on its surface.",
    emoji: "🔴",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    subtitle: "The Giant",
    distance: "778M km from Sun",
    diameter: "139,820 km",
    color1: "#C88B3A",
    color2: "#E8C880",
    color3: "#8B5E20",
    ringColor: null,
    size: 78,
    orbitDuration: "12 Earth years",
    glowColor: "200, 139, 58",
    facts: [
      { label: "Orbit Period", value: "11.9 Earth years" },
      { label: "Day Length", value: "9h 56m" },
      { label: "Moons", value: "95 confirmed" },
      { label: "Great Red Spot", value: "Storm 350+ years" },
      { label: "Mass", value: "318× Earth" },
      { label: "Composition", value: "90% Hydrogen" },
    ],
    description: "Jupiter's Great Red Spot is a storm larger than Earth that has raged for over 350 years. Its moon Europa is one of the best candidates for extraterrestrial life.",
    emoji: "🪐",
  },
  {
    id: "saturn",
    name: "Saturn",
    subtitle: "Lord of the Rings",
    distance: "1.43B km from Sun",
    diameter: "116,460 km",
    color1: "#D4A843",
    color2: "#C8A030",
    color3: "#B08020",
    ringColor: "rgba(210, 180, 100, 0.6)",
    size: 68,
    orbitDuration: "29 Earth years",
    glowColor: "212, 168, 67",
    facts: [
      { label: "Orbit Period", value: "29.4 Earth years" },
      { label: "Day Length", value: "10h 42m" },
      { label: "Moons", value: "146 confirmed" },
      { label: "Ring Span", value: "282,000 km wide" },
      { label: "Density", value: "Less than water" },
      { label: "Wind Speed", value: "1,800 km/h" },
    ],
    description: "Saturn is so light it would float on water. Its iconic rings are made of billions of ice and rock particles, ranging from tiny grains to chunks the size of houses.",
    emoji: "💫",
  },
  {
    id: "uranus",
    name: "Uranus",
    subtitle: "The Tilted Giant",
    distance: "2.87B km from Sun",
    diameter: "50,724 km",
    color1: "#7DE8E8",
    color2: "#4FC3C3",
    color3: "#2EA0A0",
    ringColor: "rgba(100, 220, 220, 0.4)",
    size: 52,
    orbitDuration: "84 Earth years",
    glowColor: "125, 232, 232",
    facts: [
      { label: "Orbit Period", value: "84 Earth years" },
      { label: "Day Length", value: "17h 14m" },
      { label: "Moons", value: "28 confirmed" },
      { label: "Axial Tilt", value: "97.77° (rolls on side)" },
      { label: "Composition", value: "Water, methane, ammonia" },
      { label: "Temperature", value: "-224 °C (coldest)" },
    ],
    description: "Uranus rotates on its side — likely from a massive ancient collision. It's the coldest planet despite not being the farthest from the Sun, and has 13 known rings.",
    emoji: "🔵",
  },
  {
    id: "neptune",
    name: "Neptune",
    subtitle: "The Windy World",
    distance: "4.5B km from Sun",
    diameter: "49,244 km",
    color1: "#3F54BA",
    color2: "#2040A0",
    color3: "#4070D0",
    ringColor: null,
    size: 50,
    orbitDuration: "165 Earth years",
    glowColor: "63, 84, 186",
    facts: [
      { label: "Orbit Period", value: "164.8 Earth years" },
      { label: "Day Length", value: "16h 6m" },
      { label: "Moons", value: "16 confirmed" },
      { label: "Wind Speed", value: "2,100 km/h (fastest)" },
      { label: "Discovery", value: "1846 by math prediction" },
      { label: "Light Travel", value: "4.1 hours from Sun" },
    ],
    description: "Neptune was discovered through mathematics — astronomers predicted its existence from Uranus' orbit before ever seeing it. Its winds are the fastest in the solar system.",
    emoji: "🌊",
  },
];

function Planet3D({ planet, isSelected }: { planet: typeof PLANETS[0]; isSelected: boolean }) {
  const { size, color1, color2, color3, glowColor } = planet;

  return (
    <div style={{ width: size + 60, height: size + 60, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      {isSelected && (
        <div style={{
          position: "absolute",
          width: size + 40,
          height: size + 40,
          borderRadius: "50%",
          border: `1px solid rgba(${glowColor}, 0.5)`,
          boxShadow: `0 0 30px rgba(${glowColor}, 0.2)`,
          animation: "pulse-ring 2s ease-in-out infinite",
        }} />
      )}
      <div style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at 35% 30%, ${color1}, ${color2} 55%, ${color3})`,
        boxShadow: `
          inset -${size * 0.22}px -${size * 0.1}px ${size * 0.35}px rgba(0,0,0,0.65),
          inset ${size * 0.06}px ${size * 0.06}px ${size * 0.2}px rgba(255,255,255,0.18),
          0 0 ${isSelected ? size * 0.9 : size * 0.4}px rgba(${glowColor}, ${isSelected ? 0.55 : 0.2}),
          0 0 ${isSelected ? size * 1.8 : size * 0.8}px rgba(${glowColor}, ${isSelected ? 0.25 : 0.08})
        `,
        position: "relative",
        overflow: "visible",
        animation: "float-planet 4s ease-in-out infinite",
        transition: "box-shadow 0.5s ease",
        flexShrink: 0,
      }}>
        {planet.id === "earth" && (
          <>
            <div style={{ position: "absolute", top: "20%", left: "15%", width: "30%", height: "22%", background: "rgba(46, 125, 50, 0.75)", borderRadius: "50% 30% 40% 30%", transform: "rotate(-20deg)" }} />
            <div style={{ position: "absolute", top: "48%", left: "32%", width: "18%", height: "18%", background: "rgba(46, 125, 50, 0.7)", borderRadius: "40% 50% 30% 40%", transform: "rotate(15deg)" }} />
          </>
        )}
        {planet.id === "jupiter" && (
          <>
            {[15, 28, 42, 56, 70].map((top, i) => (
              <div key={i} style={{ position: "absolute", top: `${top}%`, left: 0, right: 0, height: "9%", background: `rgba(${i % 2 === 0 ? "100,60,20" : "220,180,80"}, 0.28)`, borderRadius: "2px" }} />
            ))}
            <div style={{ position: "absolute", top: "40%", left: "52%", width: "26%", height: "18%", background: "rgba(180, 70, 20, 0.5)", borderRadius: "50%", transform: "rotate(-8deg)" }} />
          </>
        )}
        {planet.id === "saturn" && (
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: size * 2.5,
            height: size * 0.4,
            transform: "translate(-50%, -50%) rotateX(72deg)",
            border: `${size * 0.09}px solid rgba(210, 180, 100, 0.55)`,
            borderRadius: "50%",
            pointerEvents: "none",
          }} />
        )}
        {planet.id === "uranus" && (
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: size * 1.9,
            height: size * 0.3,
            transform: "translate(-50%, -50%) rotateX(82deg) rotateZ(90deg)",
            border: `${size * 0.05}px solid rgba(100, 220, 220, 0.35)`,
            borderRadius: "50%",
            pointerEvents: "none",
          }} />
        )}
        {planet.id === "sun" && (
          <>
            <div style={{ position: "absolute", inset: -size * 0.15, borderRadius: "50%", background: "radial-gradient(circle, transparent 65%, rgba(255, 140, 0, 0.15))", animation: "sun-pulse 2s ease-in-out infinite alternate" }} />
            <div style={{ position: "absolute", inset: -size * 0.3, borderRadius: "50%", background: "radial-gradient(circle, transparent 65%, rgba(255, 80, 0, 0.08))", animation: "sun-pulse 3s ease-in-out infinite alternate" }} />
          </>
        )}
        {planet.id === "mars" && (
          <div style={{ position: "absolute", top: "8%", left: "22%", width: "14%", height: "14%", background: "rgba(255,255,255,0.35)", borderRadius: "50%" }} />
        )}
      </div>
    </div>
  );
}

function FactCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 8,
      padding: "10px 14px",
    }}>
      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.38)", fontFamily: "'Exo 2', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 13, color: "#fff", fontFamily: "'Exo 2', sans-serif", fontWeight: 500 }}>{value}</div>
    </div>
  );
}

export default function Index() {
  const [selected, setSelected] = useState<typeof PLANETS[0]>(PLANETS[3]);
  const [panelKey, setPanelKey] = useState(0);
  const [stars] = useState(() =>
    Array.from({ length: 220 }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.4,
      opacity: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 3 + 1.5,
      delay: i * 0.04,
    }))
  );

  const handleSelect = (planet: typeof PLANETS[0]) => {
    if (planet.id === selected.id) return;
    setSelected(planet);
    setPanelKey(k => k + 1);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at 20% 30%, #040818 0%, #000308 60%, #000000 100%)",
      fontFamily: "'Exo 2', sans-serif",
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Exo+2:wght@300;400;500;600&display=swap');
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes pulse-ring {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.06); opacity: 0.2; }
        }
        @keyframes sun-pulse {
          from { transform: scale(0.97); opacity: 0.6; }
          to { transform: scale(1.07); opacity: 1; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float-planet {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .panel-anim {
          animation: fade-up 0.4s ease forwards;
        }
        .planet-btn:hover > div:first-child {
          box-shadow: 0 0 12px var(--glow) !important;
        }
        ::-webkit-scrollbar { width: 3px; height: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
      `}</style>

      {/* Starfield */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {stars.map((s, i) => (
          <div key={i} style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "#fff",
            opacity: s.opacity,
            animation: `twinkle ${s.speed}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }} />
        ))}
      </div>

      {/* Ambient glow matching selected planet */}
      <div style={{
        position: "fixed",
        top: "15%",
        left: "15%",
        width: "50vw",
        height: "50vw",
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(${selected.glowColor}, 0.07) 0%, transparent 70%)`,
        transition: "background 1s ease",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Header */}
        <header style={{
          padding: "22px 36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          backdropFilter: "blur(8px)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #FFD700, #FF6B00 60%, #FF2200)",
              boxShadow: "0 0 18px rgba(255, 140, 0, 0.7)",
              flexShrink: 0,
              animation: "sun-pulse 2s ease-in-out infinite alternate",
            }} />
            <span style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#fff",
            }}>SOLAR SYSTEM <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 400 }}>EXPLORER</span></span>
          </div>
          <div style={{
            fontSize: 11,
            color: `rgba(${selected.glowColor}, 0.8)`,
            fontFamily: "'Orbitron', monospace",
            letterSpacing: "0.18em",
            transition: "color 0.5s ease",
          }}>
            {selected.name.toUpperCase()} · {selected.subtitle.toUpperCase()}
          </div>
        </header>

        {/* Main layout */}
        <div style={{ display: "flex", flex: 1, padding: "28px 36px 28px", gap: 32, alignItems: "flex-start", minHeight: 0 }}>

          {/* LEFT — Planet list */}
          <nav style={{ width: 200, flexShrink: 0 }}>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.28)", fontFamily: "'Orbitron', monospace", letterSpacing: "0.22em", marginBottom: 14 }}>PLANETS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {PLANETS.map((planet) => {
                const active = planet.id === selected.id;
                return (
                  <button
                    key={planet.id}
                    className="planet-btn"
                    onClick={() => handleSelect(planet)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "9px 12px",
                      borderRadius: 9,
                      border: active ? `1px solid rgba(${planet.glowColor}, 0.35)` : "1px solid transparent",
                      background: active ? `rgba(${planet.glowColor}, 0.1)` : "transparent",
                      cursor: "pointer",
                      transition: "all 0.22s ease",
                      textAlign: "left",
                      width: "100%",
                    }}
                  >
                    <div style={{
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      background: `radial-gradient(circle at 35% 35%, ${planet.color1}, ${planet.color2} 55%, ${planet.color3})`,
                      boxShadow: active ? `0 0 10px rgba(${planet.glowColor}, 0.8)` : "none",
                      flexShrink: 0,
                      transition: "box-shadow 0.3s ease",
                      "--glow": `rgb(${planet.glowColor})`,
                    } as React.CSSProperties} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{
                        fontSize: 12,
                        fontWeight: active ? 600 : 400,
                        color: active ? "#fff" : "rgba(255,255,255,0.55)",
                        fontFamily: "'Exo 2', sans-serif",
                        transition: "color 0.2s",
                      }}>{planet.name}</div>
                    </div>
                    {active && <div style={{ marginLeft: "auto", width: 5, height: 5, borderRadius: "50%", background: `rgb(${planet.glowColor})`, boxShadow: `0 0 8px rgb(${planet.glowColor})`, flexShrink: 0 }} />}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* CENTER — 3D Planet display */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 20 }}>
            {/* Orbit rings behind planet */}
            <div style={{ position: "relative", marginBottom: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{
                position: "absolute",
                width: selected.size * 4,
                height: selected.size * 4,
                borderRadius: "50%",
                border: `1px dashed rgba(${selected.glowColor}, 0.07)`,
                transition: "border-color 0.7s, width 0.5s, height 0.5s",
                pointerEvents: "none",
              }} />
              <div style={{
                position: "absolute",
                width: selected.size * 2.8,
                height: selected.size * 2.8,
                borderRadius: "50%",
                border: `1px solid rgba(${selected.glowColor}, 0.1)`,
                transition: "border-color 0.7s, width 0.5s, height 0.5s",
                pointerEvents: "none",
              }} />
              <Planet3D planet={selected} isSelected={true} />
            </div>

            {/* Planet name */}
            <div key={panelKey} className="panel-anim" style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: 52,
                fontWeight: 900,
                letterSpacing: "0.06em",
                lineHeight: 1,
                background: `linear-gradient(140deg, #ffffff 30%, rgba(${selected.glowColor}, 0.85))`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: 8,
              }}>
                {selected.name.toUpperCase()}
              </div>
              <div style={{
                fontFamily: "'Exo 2', sans-serif",
                fontSize: 12,
                color: `rgba(${selected.glowColor}, 0.75)`,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                marginBottom: 16,
                transition: "color 0.5s ease",
              }}>{selected.subtitle}</div>

              {selected.orbitDuration && (
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "5px 14px",
                  borderRadius: 20,
                  border: `1px solid rgba(${selected.glowColor}, 0.28)`,
                  background: `rgba(${selected.glowColor}, 0.07)`,
                  fontSize: 11,
                  color: `rgba(${selected.glowColor}, 0.85)`,
                  fontFamily: "'Orbitron', monospace",
                  letterSpacing: "0.1em",
                }}>
                  ⟳ {selected.orbitDuration}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT — Facts panel */}
          <div style={{ width: 288, flexShrink: 0 }}>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.28)", fontFamily: "'Orbitron', monospace", letterSpacing: "0.22em", marginBottom: 14 }}>PLANETARY DATA</div>

            <div key={panelKey + "r"} className="panel-anim">
              <p style={{
                fontSize: 13,
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.58)",
                marginBottom: 16,
                fontFamily: "'Exo 2', sans-serif",
              }}>{selected.description}</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 }}>
                {selected.facts.map((f, i) => (
                  <FactCard key={i} label={f.label} value={f.value} />
                ))}
              </div>

              <div style={{
                padding: "12px 14px",
                borderRadius: 10,
                background: `rgba(${selected.glowColor}, 0.07)`,
                border: `1px solid rgba(${selected.glowColor}, 0.18)`,
                display: "flex",
                gap: 12,
                alignItems: "center",
              }}>
                <span style={{ fontSize: 28, lineHeight: 1 }}>{selected.emoji}</span>
                <div>
                  <div style={{ fontSize: 9, color: `rgba(${selected.glowColor}, 0.65)`, fontFamily: "'Orbitron', monospace", letterSpacing: "0.15em", marginBottom: 2 }}>DIAMETER</div>
                  <div style={{ fontSize: 15, color: "#fff", fontFamily: "'Exo 2', sans-serif", fontWeight: 600 }}>{selected.diameter}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom mini orbit strip */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.04)",
          padding: "16px 36px",
          display: "flex",
          alignItems: "center",
          gap: 6,
          overflowX: "auto",
        }}>
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontFamily: "'Orbitron', monospace", letterSpacing: "0.18em", marginRight: 10, whiteSpace: "nowrap" }}>SOLAR SYSTEM</span>
          {PLANETS.map((planet, i) => (
            <div key={planet.id} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button
                onClick={() => handleSelect(planet)}
                title={planet.name}
                style={{
                  width: Math.max(8, planet.size * 0.18),
                  height: Math.max(8, planet.size * 0.18),
                  borderRadius: "50%",
                  background: `radial-gradient(circle at 35% 35%, ${planet.color1}, ${planet.color3})`,
                  boxShadow: planet.id === selected.id ? `0 0 10px rgba(${planet.glowColor}, 0.9)` : "none",
                  border: "none",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "box-shadow 0.3s, transform 0.2s",
                  transform: planet.id === selected.id ? "scale(1.3)" : "scale(1)",
                  padding: 0,
                }}
              />
              {i < PLANETS.length - 1 && (
                <div style={{ width: 16, height: 1, background: "rgba(255,255,255,0.05)", flexShrink: 0 }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

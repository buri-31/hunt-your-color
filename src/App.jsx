import { useState, useRef, useCallback, useEffect } from "react";

/* ── Color theme system ── */
const THEMES = {
  default: {
    text: "#b08080", accent: "#c47070",
    light: "rgba(245,180,180,0.5)", border: "rgba(235,180,180,0.6)",
    titleGrad: "linear-gradient(180deg, #c4a46c 0%, #a08858 50%, #8a7848 100%)",
    filter: "none",
  },
  red: {
    text: "#c06060", accent: "#e07070",
    light: "rgba(240,160,160,0.5)", border: "rgba(230,140,140,0.6)",
    titleGrad: "linear-gradient(180deg, #d06060 0%, #b04040 100%)",
    filter: "hue-rotate(0deg)",
  },
  orange: {
    text: "#b87040", accent: "#d08850",
    light: "rgba(245,200,160,0.5)", border: "rgba(235,190,150,0.6)",
    titleGrad: "linear-gradient(180deg, #c88050 0%, #a06030 100%)",
    filter: "hue-rotate(25deg)",
  },
  yellow: {
    text: "#a09030", accent: "#b8a840",
    light: "rgba(245,235,170,0.5)", border: "rgba(235,225,150,0.6)",
    titleGrad: "linear-gradient(180deg, #b0a040 0%, #908020 100%)",
    filter: "hue-rotate(50deg) saturate(0.8)",
  },
  green: {
    text: "#508050", accent: "#609060",
    light: "rgba(190,225,190,0.5)", border: "rgba(170,210,170,0.6)",
    titleGrad: "linear-gradient(180deg, #609060 0%, #407040 100%)",
    filter: "hue-rotate(100deg) saturate(0.7)",
  },
  blue: {
    text: "#5060a0", accent: "#6878b8",
    light: "rgba(180,195,240,0.5)", border: "rgba(160,180,225,0.6)",
    titleGrad: "linear-gradient(180deg, #6070b0 0%, #405090 100%)",
    filter: "hue-rotate(200deg) saturate(0.7)",
  },
  indigo: {
    text: "#605090", accent: "#7868a8",
    light: "rgba(195,175,235,0.5)", border: "rgba(180,160,220,0.6)",
    titleGrad: "linear-gradient(180deg, #7060a0 0%, #504080 100%)",
    filter: "hue-rotate(240deg) saturate(0.7)",
  },
  purple: {
    text: "#805090", accent: "#9868a8",
    light: "rgba(215,175,225,0.5)", border: "rgba(200,160,210,0.6)",
    titleGrad: "linear-gradient(180deg, #9060a0 0%, #704080 100%)",
    filter: "hue-rotate(270deg) saturate(0.7)",
  },
};

const COLORS = ["red", "orange", "yellow", "green", "blue", "indigo", "purple"];

const COLOR_CIRCLE = {
  red:    { bg: "radial-gradient(circle at 40% 40%, rgba(240,140,140,0.65), rgba(240,120,120,0.08))", glow: "rgba(240,120,120,0.3)" },
  orange: { bg: "radial-gradient(circle at 40% 40%, rgba(240,190,140,0.65), rgba(240,180,120,0.08))", glow: "rgba(240,180,120,0.3)" },
  yellow: { bg: "radial-gradient(circle at 40% 40%, rgba(240,230,140,0.65), rgba(240,220,100,0.08))", glow: "rgba(240,220,100,0.3)" },
  green:  { bg: "radial-gradient(circle at 40% 40%, rgba(160,210,160,0.65), rgba(140,200,140,0.08))", glow: "rgba(140,200,140,0.3)" },
  blue:   { bg: "radial-gradient(circle at 40% 40%, rgba(150,170,230,0.65), rgba(130,150,220,0.08))", glow: "rgba(130,150,220,0.3)" },
  indigo: { bg: "radial-gradient(circle at 40% 40%, rgba(170,150,220,0.65), rgba(150,130,210,0.08))", glow: "rgba(150,130,210,0.3)" },
  purple: { bg: "radial-gradient(circle at 40% 40%, rgba(200,160,210,0.65), rgba(190,140,200,0.08))", glow: "rgba(190,140,200,0.3)" },
};

/* ── Logo: original rainbow gradient style ── */
const Logo = () => (
  <div style={{ textAlign: "center", userSelect: "none" }}>
    <span style={{
      fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontWeight: 700, fontSize: 42,
      color: "#c4a46c", textShadow: "1px 1px 0 rgba(0,0,0,0.05)",
    }}>Hunt Your</span>
    <br />
    <span style={{
      fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontWeight: 700, fontSize: 56,
      background: "linear-gradient(90deg, #e8a0a0, #e8c080, #d8d080, #90b890, #8888cc, #a088c8)",
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}>Color</span>
  </div>
);

/* ── Frames header: simple italic color name ── */
const ColorTitle = ({ color, theme, size = 30 }) => (
  <span style={{
    fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontWeight: 700,
    fontSize: size, color: theme.accent,
    textShadow: "1px 1px 0 rgba(0,0,0,0.05)",
  }}>
    {color.charAt(0).toUpperCase() + color.slice(1)}s
  </span>
);

/* ── Shared UI ── */
const BackBtn = ({ onClick, theme }) => (
  <button onClick={onClick} style={{
    position: "absolute", top: 20, left: 20, zIndex: 50,
    background: "none", border: "none",
    fontFamily: "'Cormorant Garamond', serif", fontSize: 15,
    color: theme.text, cursor: "pointer", opacity: 0.6, letterSpacing: 1,
  }}>← back</button>
);

const GlowBtn = ({ children, onClick, theme, disabled = false, style = {} }) => (
  <button onClick={onClick} disabled={disabled} style={{
    background: `radial-gradient(ellipse at center, ${theme.light} 0%, transparent 70%)`,
    border: "none", padding: "18px 52px",
    fontSize: 18, fontFamily: "'Cormorant Garamond', serif",
    color: theme.accent, cursor: disabled ? "default" : "pointer",
    letterSpacing: 2, opacity: disabled ? 0.3 : 1,
    transition: "transform 0.2s, opacity 0.3s", ...style,
  }}>{children}</button>
);

const GoldTitle = ({ children, theme, style = {} }) => (
  <h1 style={{
    fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontWeight: 700,
    fontSize: 32, color: theme.text,
    textAlign: "center", lineHeight: 1.3, margin: 0,
    textShadow: "1px 1px 0 rgba(0,0,0,0.05)", ...style,
  }}>{children}</h1>
);

const OrLink = ({ label, onClick, theme }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: theme.text, opacity: 0.4 }}>or</span>
    <button onClick={onClick} style={{
      background: "none", border: "none", fontFamily: "'Cormorant Garamond', serif",
      fontSize: 14, color: theme.text, cursor: "pointer", opacity: 0.5,
      textDecoration: "underline", textUnderlineOffset: 3,
    }}>{label}</button>
  </div>
);

const Wrap = ({ children }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 22 }}>{children}</div>
);

/* ── Screens ── */
const StartScreen = ({ onStart, theme }) => (
  <Wrap>
    <Logo />
    <GlowBtn onClick={onStart} theme={theme}>start</GlowBtn>
  </Wrap>
);

const AreaScreen = ({ area, setArea, onNext, onRandom, onBack, theme }) => (
  <Wrap>
    <BackBtn onClick={onBack} theme={theme} />
    <GoldTitle theme={theme}>Where to go?</GoldTitle>
    <input type="text" value={area} onChange={e => setArea(e.target.value)} placeholder="장소를 입력하세요"
      style={{
        width: 240, padding: "12px 16px", border: `1px solid ${theme.border}`, borderRadius: 8,
        background: "rgba(255,255,255,0.5)", backdropFilter: "blur(4px)",
        fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: theme.text,
        outline: "none", textAlign: "center",
      }}
    />
    <OrLink label="random suggestion" onClick={onRandom} theme={theme} />
    <GlowBtn onClick={onNext} theme={theme} disabled={!area.trim()}>next</GlowBtn>
  </Wrap>
);

const LocationScreen = ({ onSelect, onManual, onBack, theme }) => {
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState([]);
  useEffect(() => {
    const fb = ["홍대입구역", "성수역", "이태원역", "익선동"];
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          const all = ["홍대입구역","합정역","상수역","망원역","연남동","이태원역","성수역","을지로역","익선동","북촌","삼청동","경복궁역"];
          setList(all.sort(() => Math.random() - 0.5).slice(0, 4)); setLoading(false);
        },
        () => { setList(fb); setLoading(false); }
      );
    } else { setList(fb); setLoading(false); }
  }, []);
  return (
    <Wrap>
      <BackBtn onClick={onBack} theme={theme} />
      <GoldTitle theme={theme}>How about here?</GoldTitle>
      {loading ? (
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: theme.text, opacity: 0.5 }}>finding nearby places...</span>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 240 }}>
          {list.map(s => (
            <button key={s} onClick={() => onSelect(s)} style={{
              padding: "13px 20px", background: "rgba(255,255,255,0.5)",
              border: `1px solid ${theme.border}`, borderRadius: 12,
              fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: theme.text,
              cursor: "pointer", textAlign: "center", backdropFilter: "blur(4px)",
            }}>📍 {s}</button>
          ))}
        </div>
      )}
      <OrLink label="type your own" onClick={onManual} theme={theme} />
    </Wrap>
  );
};

const ColorScreen = ({ sel, setSel, onNext, onRandom, onBack, theme }) => {
  // Derive the active theme for the next button from the currently selected color
  const nextTheme = sel ? THEMES[sel] : theme;
  return (
    <Wrap>
      <BackBtn onClick={onBack} theme={theme} />
      <GoldTitle theme={theme}>Which color to hunt?</GoldTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, justifyItems: "center", padding: "0 24px" }}>
        {COLORS.map(c => {
          const cc = COLOR_CIRCLE[c];
          const ct = THEMES[c];
          const isSel = sel === c;
          return (
            <button key={c} onClick={() => setSel(c)} style={{
              width: 76, height: 76, borderRadius: "50%",
              border: isSel ? `3px solid ${ct.text}` : "2px solid transparent",
              background: cc.bg, boxShadow: `0 0 20px ${cc.glow}`,
              cursor: "pointer", fontFamily: "'Cormorant Garamond', serif",
              fontSize: 14, color: ct.text,
              transform: isSel ? "scale(1.12)" : "scale(1)",
              transition: "transform 0.2s, box-shadow 0.2s, border 0.2s",
              WebkitAppearance: "none", appearance: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{c}</button>
          );
        })}
      </div>
      <OrLink label="random suggestion" onClick={onRandom} theme={theme} />
      <GlowBtn onClick={sel ? onNext : undefined} theme={nextTheme} disabled={!sel}>next</GlowBtn>
    </Wrap>
  );
};

const SuggestionScreen = ({ color, onAccept, onChoose, onBack }) => {
  const cc = COLOR_CIRCLE[color]; const ct = THEMES[color];
  return (
    <Wrap>
      <BackBtn onClick={onBack} theme={ct} />
      <GoldTitle theme={ct}>How about..</GoldTitle>
      <div style={{
        width: 100, height: 100, borderRadius: "50%",
        background: cc.bg, boxShadow: `0 0 40px ${cc.glow}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: ct.text,
      }}>{color}</div>
      <GlowBtn onClick={onAccept} theme={ct}>next</GlowBtn>
      <OrLink label="select color" onClick={onChoose} theme={ct} />
    </Wrap>
  );
};

const CountScreen = ({ onSelect, onBack, theme }) => (
  <Wrap>
    <BackBtn onClick={onBack} theme={theme} />
    <GoldTitle theme={theme} style={{ fontSize: 28 }}>How many pictures<br />do you hunt?</GoldTitle>
    <div style={{ display: "flex", gap: 28 }}>
      {[4, 9, 16].map(n => (
        <button key={n} onClick={() => onSelect(n)} style={{
          width: 72, height: 72, borderRadius: "50%", border: "none",
          background: `radial-gradient(ellipse at center, ${theme.light} 0%, transparent 70%)`,
          cursor: "pointer", fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20, color: theme.accent, transition: "transform 0.2s",
        }}>{n}</button>
      ))}
    </div>
  </Wrap>
);

/* ── Frames Screen ── */
const FramesScreen = ({ color, area, count, onBack, theme }) => {
  const [photos, setPhotos] = useState(Array(count).fill(null));
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);
  const [menu, setMenu] = useState(null);
  const [lpTimer, setLpTimer] = useState(null);
  const fileRef = useRef(null);
  const [slot, setSlot] = useState(null);
  const canvasRef = useRef(null);

  const today = new Date();
  const dateStr = `${String(today.getDate()).padStart(2, "0")} ${today.toLocaleString("en", { month: "short" })}. ${today.getFullYear()}`;
  const cols = count === 4 ? 2 : count === 9 ? 3 : 4;
  const rows = Math.ceil(count / cols);
  const allFilled = photos.every(p => p !== null);

  const clickSlot = (i) => { if (dragIdx !== null) return; photos[i] ? setMenu(i) : (setSlot(i), fileRef.current.click()); };
  const onFile = (e) => {
    const f = e.target.files[0];
    if (f && slot !== null) {
      const r = new FileReader();
      r.onload = ev => { setPhotos(p => { const c = [...p]; c[slot] = ev.target.result; return c; }); setSlot(null); };
      r.readAsDataURL(f);
    }
    e.target.value = "";
  };
  const doReplace = (i) => { setSlot(i); setMenu(null); setTimeout(() => fileRef.current.click(), 50); };
  const doRemove = (i) => { setPhotos(p => { const c = [...p]; c[i] = null; return c; }); setMenu(null); };
  const swap = (a, b) => { if (a === b) return; setPhotos(p => { const c = [...p]; const t = c[a]; c[a] = c[b]; c[b] = t; return c; }); };

  const save = useCallback(() => {
    const cv = canvasRef.current; if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = 1080, pad = 40, hH = 120;
    const gW = W - pad * 2, cW = gW / cols, cH = cW * 4 / 3, gH = rows * cH;
    const H = hH + gH + pad * 2;
    cv.width = W; cv.height = H;
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
    ctx.font = "italic bold 52px Georgia, serif"; ctx.fillStyle = theme.accent;
    const ttl = color.charAt(0).toUpperCase() + color.slice(1) + "s";
    ctx.fillText(ttl, pad, pad + 60);
    ctx.font = "16px Georgia, serif"; ctx.fillStyle = theme.text; ctx.globalAlpha = 0.6;
    ctx.fillText("📍" + area, pad + ctx.measureText(ttl).width + 16, pad + 60);
    ctx.textAlign = "right"; ctx.fillText(dateStr, W - pad, pad + 60);
    ctx.textAlign = "left"; ctx.globalAlpha = 1;
    ctx.strokeStyle = theme.border; ctx.lineWidth = 3;
    ctx.strokeRect(pad, hH, gW, gH);
    let loaded = 0; const total = photos.filter(Boolean).length;
    if (total === 0) return;
    photos.forEach((src, i) => {
      if (!src) return;
      const img = new Image(); img.onload = () => {
        const col = i % cols, row = Math.floor(i / cols);
        const x = pad + col * cW, y = hH + row * cH;
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, cW, cH); ctx.clip();
        const sc = Math.max(cW / img.width, cH / img.height);
        ctx.drawImage(img, x - (img.width * sc - cW) / 2, y - (img.height * sc - cH) / 2, img.width * sc, img.height * sc);
        ctx.restore();
        loaded++;
        if (loaded === total) {
          const a = document.createElement("a");
          a.download = "color-hunt-" + color + ".png";
          a.href = cv.toDataURL("image/png"); a.click();
        }
      };
      img.src = src;
    });
  }, [photos, color, area, cols, rows, theme, dateStr]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={onFile} style={{ display: "none" }} />
      <BackBtn onClick={onBack} theme={theme} />

      {/* Header with mixed-font color title */}
      <div style={{ padding: "20px 20px 8px", display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 36 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <ColorTitle color={color} theme={theme} size={30} />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 12, color: theme.text, opacity: 0.55 }}>📍{area}</span>
        </div>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 12, color: theme.text, opacity: 0.4 }}>{dateStr}</span>
      </div>

      {/* Grid — 3:4 portrait, 0 gap everywhere */}
      <div style={{
        flex: 1, margin: "0 16px", border: `2.5px solid ${theme.border}`,
        display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gridAutoRows: "1fr",
        gap: 0, overflow: "hidden", background: "rgba(255,255,255,0.2)",
      }}>
        {photos.map((ph, i) => (
          <div key={i} data-slot={i}
            draggable={!!ph}
            onDragStart={() => ph && setDragIdx(i)}
            onDragOver={e => { e.preventDefault(); setOverIdx(i); }}
            onDrop={() => { if (dragIdx !== null) swap(dragIdx, i); setDragIdx(null); setOverIdx(null); }}
            onDragEnd={() => { setDragIdx(null); setOverIdx(null); }}
            onTouchStart={() => { if (!ph) return; const t = setTimeout(() => setDragIdx(i), 500); setLpTimer(t); }}
            onTouchEnd={() => { if (lpTimer) clearTimeout(lpTimer); setLpTimer(null); if (dragIdx !== null && overIdx !== null) swap(dragIdx, overIdx); setDragIdx(null); setOverIdx(null); }}
            onTouchMove={e => { if (dragIdx !== null) { const t = e.touches[0]; const el = document.elementFromPoint(t.clientX, t.clientY); if (el) { const s = el.getAttribute("data-slot"); if (s !== null) setOverIdx(parseInt(s)); } } }}
            onClick={() => clickSlot(i)}
            style={{
              position: "relative", background: ph ? "transparent" : "rgba(255,255,255,0.3)",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
              outline: overIdx === i ? `3px solid ${theme.accent}` : `0.5px solid ${theme.border}`,
              outlineOffset: overIdx === i ? "-3px" : "0",
              opacity: dragIdx === i ? 0.3 : 1, transition: "opacity 0.15s",
            }}
          >
            {ph ? (
              <img src={ph} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
            ) : (
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: theme.accent, opacity: 0.25 }}>{i + 1}</span>
            )}
          </div>
        ))}
      </div>

      {/* Context menu */}
      {menu !== null && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.12)", backdropFilter: "blur(6px)" }} onClick={() => setMenu(null)}>
          <div onClick={e => e.stopPropagation()} style={{ background: "rgba(255,255,255,0.93)", borderRadius: 16, padding: "20px 40px", display: "flex", flexDirection: "column", gap: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}>
            <button onClick={() => doReplace(menu)} style={{ background: "none", border: "none", fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: theme.text, cursor: "pointer", padding: "8px 16px" }}>사진 변경</button>
            <div style={{ height: 1, background: theme.border }} />
            <button onClick={() => doRemove(menu)} style={{ background: "none", border: "none", fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: theme.accent, cursor: "pointer", padding: "8px 16px" }}>삭제</button>
          </div>
        </div>
      )}

      <div style={{ padding: "10px 16px 24px", display: "flex", justifyContent: "center" }}>
        <GlowBtn onClick={save} theme={theme} disabled={!allFilled} style={{ padding: "14px 56px" }}>save</GlowBtn>
      </div>
    </div>
  );
};

/* ── Main ── */
export default function ColorHuntApp() {
  const [screen, setScreen] = useState("start");
  const [area, setArea] = useState("");
  const [selColor, setSelColor] = useState(null);
  const [sugColor, setSugColor] = useState(null);
  const [count, setCount] = useState(4);
  const [fade, setFade] = useState("in");

  const theme = selColor ? THEMES[selColor] : sugColor ? THEMES[sugColor] : THEMES.default;
  const bgFilter = selColor ? THEMES[selColor].filter : sugColor ? THEMES[sugColor].filter : "none";

  const go = (s) => { setFade("out"); setTimeout(() => { setScreen(s); setFade("in"); }, 260); };
  const randColor = () => { setSugColor(COLORS[Math.floor(Math.random() * COLORS.length)]); go("suggestion"); };

  return (
    <div style={{ width: "100%", maxWidth: 430, height: "100dvh", margin: "0 auto", position: "relative", overflow: "hidden", fontFamily: "'Cormorant Garamond', serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&family=Cormorant+Garamond:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* BG with color-based hue shift */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "url(/bg.png)",
        backgroundSize: "cover", backgroundPosition: "center",
        filter: bgFilter, transition: "filter 0.6s ease",
      }} />

      <div style={{
        position: "relative", zIndex: 1, height: "100%",
        opacity: fade === "in" ? 1 : 0,
        transform: fade === "in" ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 0.26s ease, transform 0.26s ease",
      }}>
        {screen === "start" && <StartScreen onStart={() => go("area")} theme={THEMES.default} />}
        {screen === "area" && <AreaScreen area={area} setArea={setArea} onNext={() => go("color")} onRandom={() => go("location")} onBack={() => go("start")} theme={theme} />}
        {screen === "location" && <LocationScreen onSelect={l => { setArea(l); go("color"); }} onManual={() => go("area")} onBack={() => go("area")} theme={theme} />}
        {screen === "color" && <ColorScreen sel={selColor} setSel={setSelColor} onNext={() => go("count")} onRandom={randColor} onBack={() => go("area")} theme={theme} />}
        {screen === "suggestion" && sugColor && <SuggestionScreen color={sugColor} onAccept={() => { setSelColor(sugColor); go("count"); }} onChoose={() => go("color")} onBack={() => go("area")} />}
        {screen === "count" && <CountScreen onSelect={n => { setCount(n); go("frames"); }} onBack={() => go("color")} theme={theme} />}
        {screen === "frames" && <FramesScreen color={selColor} area={area} count={count} onBack={() => go("count")} theme={theme} />}
      </div>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #fff; overflow: hidden; }
        button:active { transform: scale(0.96) !important; }
        input::placeholder { color: rgba(160,140,120,0.4); }
      `}</style>
    </div>
  );
}

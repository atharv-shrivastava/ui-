import { useState } from "react";
import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Menu,
  Move3D,
  Sparkles,
  X,
} from "lucide-react";
import { AetherScene, type SceneMode } from "./components/AetherScene";

const modes: { id: SceneMode; number: string; name: string; note: string }[] = [
  { id: "aether", number: "01", name: "Aether", note: "Electric / fluid" },
  { id: "solar", number: "02", name: "Solar", note: "Warm / magnetic" },
  { id: "moss", number: "03", name: "Moss", note: "Organic / quiet" },
];

const studies = [
  {
    mode: "aether" as const,
    number: "01",
    title: "Light, held.",
    description: "A surface that shifts between liquid colour and hard light.",
    className: "study-art-aether",
  },
  {
    mode: "solar" as const,
    number: "02",
    title: "Heat, shaped.",
    description: "Warmth translated into form, texture, and atmosphere.",
    className: "study-art-solar",
  },
  {
    mode: "moss" as const,
    number: "03",
    title: "Nature, abstracted.",
    description: "An organic palette with a deliberately digital pulse.",
    className: "study-art-moss",
  },
];

function App() {
  const [mode, setMode] = useState<SceneMode>("aether");
  const [menuOpen, setMenuOpen] = useState(false);
  const activeMode = modes.find((item) => item.id === mode) ?? modes[0];

  const explore = () => {
    document.getElementById("object-studies")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Aether home">
          <span className="brand-mark"><Aperture size={22} strokeWidth={1.5} /></span>
          <span>AETHER<span className="brand-period">.</span></span>
        </a>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#object-studies" onClick={() => setMenuOpen(false)}>Objects</a>
          <a href="#philosophy" onClick={() => setMenuOpen(false)}>Approach</a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="header-right">
          <span className="header-index">INDEPENDENT DIGITAL STUDIO <i /></span>
          <a className="header-link" href="#object-studies">Explore <ArrowUpRight size={15} /></a>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> DIGITAL MATTER / STUDY NO. 001</p>
          <h1>Ideas with<br /><em>gravity.</em></h1>
          <p className="hero-description">
            A playground for light, form, and interaction. We make digital
            things feel a little more tangible.
          </p>

          <div className="hero-actions">
            <button className="button-primary" type="button" onClick={explore}>
              Explore the objects <ArrowUpRight size={17} />
            </button>
            <a className="button-quiet" href="#philosophy">
              The thinking <ArrowRight size={16} />
            </a>
          </div>

          <div className="hero-footnote">
            <div className="footnote-item">
              <span className="meta-label">DISCIPLINE</span>
              <span>Digital craft / 3D</span>
            </div>
            <div className="footnote-item">
              <span className="meta-label">CURRENT STUDY</span>
              <span>Light in motion</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Interactive 3D object">
          <div className="visual-wash" aria-hidden="true" />
          <div className="scene-topline">
            <span><span className="live-dot" /> LIVE CANVAS</span>
            <span>WEBGL / 001</span>
          </div>

          <AetherScene mode={mode} />

          <div className="object-caption caption-top">
            <span className="caption-number">FIG. 001</span>
            <span>THE AETHER FORM</span>
          </div>

          <div className="object-caption caption-bottom">
            <span className="caption-rule" />
            <span>One object. Infinite states.</span>
          </div>

          <div className="scene-controls">
            <div className="mode-control">
              <span className="control-label">SELECT A MATERIAL</span>
              <div className="mode-picker" role="group" aria-label="Choose object colour mode">
                {modes.map((item) => (
                  <button
                    className={mode === item.id ? "mode-button mode-active" : "mode-button"}
                    type="button"
                    key={item.id}
                    aria-pressed={mode === item.id}
                    onClick={() => setMode(item.id)}
                  >
                    <span className={"mode-swatch swatch-" + item.id} />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="drag-hint"><Move3D size={15} /> DRAG TO ROTATE</div>
          </div>

          <div className="floating-spec spec-left">
            <span className="spec-icon"><Sparkles size={15} /></span>
            <span><b>REAL-TIME</b><small>Procedural material</small></span>
          </div>
          <div className="floating-spec spec-right">
            <span className="spec-big">03</span>
            <span><b>COLOURWAYS</b><small>{activeMode.note}</small></span>
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Studio disciplines">
        <span>FORM FOLLOWS FEELING</span><i />
        <span>SPATIAL EXPERIMENTS</span><i />
        <span>INTERACTION AS MATERIAL</span><i />
        <span>FORM FOLLOWS FEELING</span>
      </div>

      <section className="studies-section" id="object-studies">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> THE OBJECT LIBRARY / 001—003</p>
            <h2>Different moods.<br /><em>Same matter.</em></h2>
          </div>
          <p className="section-intro">
            Change the atmosphere. Each colourway is a different interpretation
            of the same underlying geometry. Pick one and watch the object respond.
          </p>
        </div>

        <div className="study-grid">
          {studies.map((study) => (
            <button
              className={mode === study.mode ? "study-card study-card-active" : "study-card"}
              type="button"
              key={study.number}
              onClick={() => {
                setMode(study.mode);
                document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
              }}
              aria-pressed={mode === study.mode}
            >
              <span className="study-card-top">
                <span>OBJECT / {study.number}</span>
                <ArrowUpRight size={18} />
              </span>
              <span className={"study-art " + study.className} aria-hidden="true">
                <span className="study-art-orb" />
                <span className="study-art-ring" />
              </span>
              <span className="study-card-bottom">
                <span><b>{study.title}</b><small>{study.description}</small></span>
                <span className="study-arrow"><ArrowRight size={17} /></span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="philosophy-section" id="philosophy">
        <div className="philosophy-mark"><Layers size={22} strokeWidth={1.4} /><span>NOT JUST PIXELS.</span></div>
        <div className="philosophy-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A SMALL DESIGN PHILOSOPHY</p>
          <h2>Make it move.<br /><em>Make it mean something.</em></h2>
          <p>
            Good interfaces do more than arrange information. They create a
            feeling, establish a rhythm, and invite curiosity. This little
            experiment puts interaction at the centre of the composition.
          </p>
          <a className="text-link" href="#footer">A note from the studio <ArrowUpRight size={16} /></a>
        </div>
        <div className="philosophy-stamp" aria-hidden="true">
          <span>DESIGNED TO BE</span>
          <b>FELT</b>
          <span>NOT JUST SEEN · 2026</span>
        </div>
      </section>

      <footer className="site-footer" id="footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark"><Aperture size={22} strokeWidth={1.5} /></span>
          <span>AETHER<span className="brand-period">.</span></span>
        </a>
        <span className="footer-note">A digital study in light, form, and feeling.</span>
        <a className="footer-top" href="#top">BACK TO TOP <ArrowUpRight size={15} /></a>
        <span className="footer-year">© 2026 / EXPERIMENTAL UI</span>
      </footer>
    </main>
  );
}

export default App;

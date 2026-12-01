import { useState, useMemo } from 'react';
import Header, { ThemeProvider, FavoritesProvider, useTheme } from './components/Header';
import ProductCard from './components/ProductCard';
import Knife3DViewer from './components/Knife3DViewer';
import Footer from './components/Footer';
import './App.css';

/* ═══════════════════════════════════════════════════════════════
   X KNIFES — Main Application
   Strictly: Butterfly Knife · Karambit · M9 Bayonet · Skeleton
   Hero 3D Butterfly Animation · Collection Filters · 3D Inspect Lab
   ═══════════════════════════════════════════════════════════════ */

// ─── Complete Knife Catalog (Strictly 4 Requested Types) ──────
const KNIVES_CATALOG = [
  // ── BUTTERFLY KNIVES ────────────────────────────────────────
  {
    id: 'bf-doppler-ruby',
    name: 'Butterfly | Ruby Bloodline',
    type: 'butterfly',
    typeLabel: 'Butterfly Knife',
    skin: 'Doppler Ruby',
    rarity: 'contraband',
    wear: 'Factory New',
    price: '$1,890',
    oldPrice: '$2,150',
    numericPrice: 1890,
    image: '/knives/butterfly-modern.jpg',
    bladeColor: '#ff1f4b',
    accentColor: '#ff2d2d',
    gradient: 'linear-gradient(135deg, #2a0812 0%, #5c0f24 50%, #140509 100%)',
    stats: { Balans: 98, Tezlik: 99, Otkirlik: 95 },
    steel: 'M390 Bohler',
    weight: '118g',
    length: '24.5 cm',
  },
  {
    id: 'bf-fade-spectrum',
    name: 'Butterfly | Crimson Fade',
    type: 'butterfly',
    typeLabel: 'Butterfly Knife',
    skin: 'Full Fade',
    rarity: 'legendary',
    wear: 'Factory New',
    price: '$1,450',
    oldPrice: '$1,680',
    numericPrice: 1450,
    image: '/knives/butterfly-modern.jpg',
    bladeColor: '#ff7b00',
    accentColor: '#f59e0b',
    gradient: 'linear-gradient(135deg, #2c1308 0%, #5e260c 50%, #160904 100%)',
    stats: { Balans: 96, Tezlik: 97, Otkirlik: 93 },
    steel: 'S35VN Steel',
    weight: '122g',
    length: '24.2 cm',
  },
  {
    id: 'bf-lore-gold',
    name: 'Butterfly | Mafia Lore',
    type: 'butterfly',
    typeLabel: 'Butterfly Knife',
    skin: 'Gold & Obsidian',
    rarity: 'epic',
    wear: 'Minimal Wear',
    price: '$1,290',
    numericPrice: 1290,
    image: '/knives/butterfly-modern.jpg',
    bladeColor: '#e5b842',
    accentColor: '#fbbf24',
    gradient: 'linear-gradient(135deg, #211a08 0%, #44340e 50%, #0e0b04 100%)',
    stats: { Balans: 95, Tezlik: 94, Otkirlik: 94 },
    steel: 'Damascus Gold',
    weight: '125g',
    length: '24.5 cm',
  },
  {
    id: 'bf-night-obsidian',
    name: 'Butterfly | Night Stealth',
    type: 'butterfly',
    typeLabel: 'Butterfly Knife',
    skin: 'Matte Obsidian',
    rarity: 'rare',
    wear: 'Minimal Wear',
    price: '$940',
    oldPrice: '$1,080',
    numericPrice: 940,
    image: '/knives/butterfly-modern.jpg',
    bladeColor: '#8d99ae',
    accentColor: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #10121d 0%, #23273d 50%, #090a10 100%)',
    stats: { Balans: 94, Tezlik: 96, Otkirlik: 91 },
    steel: '440C Titanium Coat',
    weight: '115g',
    length: '24.0 cm',
  },

  // ── KARAMBIT KNIVES ─────────────────────────────────────────
  {
    id: 'kr-crimson-web',
    name: 'Karambit | Crimson Web',
    type: 'karambit',
    typeLabel: 'Karambit',
    skin: 'Crimson Web',
    rarity: 'contraband',
    wear: 'Factory New',
    price: '$1,750',
    oldPrice: '$1,990',
    numericPrice: 1750,
    image: 'https://s-wiki.cs.money/skins/karambit-crimson-web/icon-medium-46c57891.webp',
    bladeColor: '#e11d48',
    accentColor: '#ff2d2d',
    gradient: 'linear-gradient(135deg, #2b070e 0%, #590d1b 50%, #120407 100%)',
    stats: { Balans: 95, Tezlik: 98, Otkirlik: 99 },
    steel: 'D2 Tool Steel',
    weight: '132g',
    length: '19.5 cm',
  },
  {
    id: 'kr-sapphire-ice',
    name: 'Karambit | Midnight Sapphire',
    type: 'karambit',
    typeLabel: 'Karambit',
    skin: 'Sapphire Phase',
    rarity: 'legendary',
    wear: 'Factory New',
    price: '$1,520',
    numericPrice: 1520,
    image: 'https://cfdn.wiki.skin.club/gamedata/media/weapon_knife_karambit;paint.am_doppler_phase2;common;unique;0;0;&0;5.webp',
    bladeColor: '#3b82f6',
    accentColor: '#60a5fa',
    gradient: 'linear-gradient(135deg, #07132c 0%, #0e2a5c 50%, #040914 100%)',
    stats: { Balans: 94, Tezlik: 96, Otkirlik: 97 },
    steel: 'VG-10 Cobalt',
    weight: '128g',
    length: '19.2 cm',
  },
  {
    id: 'kr-tiger-tooth',
    name: 'Karambit | Tiger Tooth',
    type: 'karambit',
    typeLabel: 'Karambit',
    skin: 'Anodized Gold',
    rarity: 'epic',
    wear: 'Minimal Wear',
    price: '$1,180',
    oldPrice: '$1,340',
    numericPrice: 1180,
    image: 'https://s-wiki.cs.money/skins/karambit-lore/icon-medium-f60150e5.webp',
    bladeColor: '#f59e0b',
    accentColor: '#f59e0b',
    gradient: 'linear-gradient(135deg, #241705 0%, #4d310a 50%, #100a02 100%)',
    stats: { Balans: 92, Tezlik: 95, Otkirlik: 96 },
    steel: 'AUS-8A',
    weight: '130g',
    length: '19.5 cm',
  },
  {
    id: 'kr-black-laminate',
    name: 'Karambit | Shadow Carbon',
    type: 'karambit',
    typeLabel: 'Karambit',
    skin: 'Black Laminate',
    rarity: 'uncommon',
    wear: 'Field-Tested',
    price: '$820',
    numericPrice: 820,
    image: 'https://s-wiki.cs.money/skins/karambit-crimson-web/icon-medium-46c57891.webp',
    bladeColor: '#94a3b8',
    accentColor: '#5b9bd5',
    gradient: 'linear-gradient(135deg, #111318 0%, #272b36 50%, #090a0d 100%)',
    stats: { Balans: 90, Tezlik: 93, Otkirlik: 94 },
    steel: '440C Carbon',
    weight: '135g',
    length: '19.0 cm',
  },

  // ── M9 BAYONET KNIVES ───────────────────────────────────────
  {
    id: 'm9-autotronic',
    name: 'M9 Bayonet | Autotronic X',
    type: 'm9-bayonet',
    typeLabel: 'M9 Bayonet',
    skin: 'Autotronic Red',
    rarity: 'contraband',
    wear: 'Factory New',
    price: '$1,690',
    oldPrice: '$1,920',
    numericPrice: 1690,
    image: 'https://s-wiki.cs.money/skins/m9-bayonet-autotronic/icon-medium-08cb9f31.webp',
    bladeColor: '#dc2626',
    accentColor: '#ff2d2d',
    gradient: 'linear-gradient(135deg, #270909 0%, #521111 50%, #120404 100%)',
    stats: { Balans: 93, Tezlik: 89, Otkirlik: 99 },
    steel: '1095 Tactical',
    weight: '295g',
    length: '31.0 cm',
  },
  {
    id: 'm9-gamma-emerald',
    name: 'M9 Bayonet | Emerald Venom',
    type: 'm9-bayonet',
    typeLabel: 'M9 Bayonet',
    skin: 'Gamma Emerald',
    rarity: 'legendary',
    wear: 'Factory New',
    price: '$1,580',
    numericPrice: 1580,
    image: 'https://s-wiki.cs.money/skins/m9-bayonet-gamma-doppler-emerald/icon-light-d9a9d8df.webp',
    bladeColor: '#10b981',
    accentColor: '#34d399',
    gradient: 'linear-gradient(135deg, #062118 0%, #0b4632 50%, #03100b 100%)',
    stats: { Balans: 91, Tezlik: 88, Otkirlik: 98 },
    steel: 'CPM-3V',
    weight: '290g',
    length: '31.0 cm',
  },
  {
    id: 'm9-damascus-steel',
    name: 'M9 Bayonet | Damascus Forge',
    type: 'm9-bayonet',
    typeLabel: 'M9 Bayonet',
    skin: 'Damascus Steel',
    rarity: 'rare',
    wear: 'Minimal Wear',
    price: '$1,090',
    oldPrice: '$1,250',
    numericPrice: 1090,
    image: 'https://s-wiki.cs.money/skins/m9-bayonet-doppler-black-pearl/icon-light-0ce42e90.webp',
    bladeColor: '#cbd5e1',
    accentColor: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #161822 0%, #2d3247 50%, #0a0b10 100%)',
    stats: { Balans: 90, Tezlik: 87, Otkirlik: 96 },
    steel: '67-Layer Damascus',
    weight: '305g',
    length: '31.2 cm',
  },

  // ── SKELETON KNIVES ─────────────────────────────────────────
  {
    id: 'sk-crimson-slaughter',
    name: 'Skeleton | Blood Slaughter',
    type: 'skeleton',
    typeLabel: 'Skeleton Knife',
    skin: 'Crimson Slaughter',
    rarity: 'contraband',
    wear: 'Factory New',
    price: '$1,390',
    oldPrice: '$1,590',
    numericPrice: 1390,
    image: '/knives/skeleton-modern.jpg',
    bladeColor: '#ef4444',
    accentColor: '#ff2d2d',
    gradient: 'linear-gradient(135deg, #28080c 0%, #540f18 50%, #100305 100%)',
    stats: { Balans: 99, Tezlik: 97, Otkirlik: 95 },
    steel: 'S30V Skeleton',
    weight: '86g',
    length: '21.5 cm',
  },
  {
    id: 'sk-case-hardened',
    name: 'Skeleton | Blue Steel Gem',
    type: 'skeleton',
    typeLabel: 'Skeleton Knife',
    skin: 'Case Hardened',
    rarity: 'epic',
    wear: 'Minimal Wear',
    price: '$1,120',
    numericPrice: 1120,
    image: '/knives/skeleton-modern.jpg',
    bladeColor: '#38bdf8',
    accentColor: '#d946ef',
    gradient: 'linear-gradient(135deg, #0b1629 0%, #18325c 50%, #050a14 100%)',
    stats: { Balans: 97, Tezlik: 96, Otkirlik: 93 },
    steel: 'Titanium Nitride',
    weight: '84g',
    length: '21.5 cm',
  },
  {
    id: 'sk-vanilla-phantom',
    name: 'Skeleton | Phantom Chrome',
    type: 'skeleton',
    typeLabel: 'Skeleton Knife',
    skin: 'Brushed Chrome',
    rarity: 'rare',
    wear: 'Factory New',
    price: '$790',
    oldPrice: '$890',
    numericPrice: 790,
    image: '/knives/skeleton-modern.jpg',
    bladeColor: '#e2e8f0',
    accentColor: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #14161f 0%, #2a2f40 50%, #090a0f 100%)',
    stats: { Balans: 96, Tezlik: 95, Otkirlik: 92 },
    steel: '440C Mirror',
    weight: '82g',
    length: '21.0 cm',
  },
];

const CATEGORY_TABS = [
  { id: 'all', label: 'BARCHASI', icon: '⚡' },
  { id: 'butterfly', label: 'BUTTERFLY', icon: '🦋' },
  { id: 'karambit', label: 'KARAMBIT', icon: '⚔️' },
  { id: 'm9-bayonet', label: 'M9 BAYONET', icon: '🗡️' },
  { id: 'skeleton', label: 'SKELETON', icon: '💀' },
];

// ═══════════════════════════════════════════════════════════════
// HERO 3D BUTTERFLY SHOWCASE (Real Three.js WebGL Balisong)
// ═══════════════════════════════════════════════════════════════
function HeroButterfly3D({ onOpenInspect }) {
  const [autoSpin, setAutoSpin] = useState(true);
  const [trickTrigger, setTrickTrigger] = useState(1);

  const heroKnife = useMemo(
    () => ({
      id: 'hero-butterfly-ruby',
      type: 'butterfly',
      bladeColor: '#ff2d2d',
      accentColor: '#ff2d2d',
    }),
    []
  );

  return (
    <div className="hero-3d-stage">
      <div className="hero-stage-ring ring-outer" />
      <div className="hero-stage-ring ring-inner" />

      <div style={{ width: '100%', height: '100%', zIndex: 2 }}>
        <Knife3DViewer
          knife={heroKnife}
          trickTrigger={trickTrigger}
          autoRotate={autoSpin}
          showGrid={false}
          height={460}
        />
      </div>

      <div className="hero-3d-controls">
        <button
          className="hero-3d-pill"
          onClick={() => setTrickTrigger((t) => t + 1)}
        >
          🦋 Y2K Balisong Flip
        </button>
        <button
          className={`hero-3d-pill ${autoSpin ? 'active' : ''}`}
          onClick={() => setAutoSpin((v) => !v)}
        >
          {autoSpin ? '⏸ Avto Aylanish' : '▶ Avto Aylanish'}
        </button>
        <button className="hero-3d-pill primary" onClick={onOpenInspect}>
          🔍 3D Labda Ko‘rish
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// 3D INSPECT LAB SECTION — Real WebGL 3D Engine & Trick Animations
// ═══════════════════════════════════════════════════════════════
function InspectLabSection({ knives, selectedKnifeId, onSelectKnife }) {
  const activeKnife = useMemo(
    () => knives.find((k) => k.id === selectedKnifeId) || knives[0],
    [knives, selectedKnifeId]
  );

  const [autoSpin, setAutoSpin] = useState(true);
  const [wireframeGrid, setWireframeGrid] = useState(true);
  const [trickTrigger, setTrickTrigger] = useState(0);
  const [rotStats, setRotStats] = useState({ x: 10, y: 334, zoom: 100 });

  const animLabel = {
    butterfly: '🦋 Butterfly Y2K Rollover',
    karambit: '⚔️ Karambit Finger-Ring Twirl',
    'm9-bayonet': '🗡️ M9 Bayonet Tactical Draw',
    skeleton: '💀 Skeleton Aerial Throw Spin',
  }[activeKnife.type];

  return (
    <section id="inspect" className="inspect-lab-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-kicker">HAQIQIY 3D WEBGL LABORATORIYA</span>
          <h2 className="section-title">3D INSPECT &amp; QO‘LDA AYLANTIRISH</h2>
          <p className="section-subtitle">
            Istalgan pichoqni tanlang, sichqoncha yoki barmoq bilan haqiqiy 3D fazoda aylantiring va real trick animatsiyasini ishga tushiring.
          </p>
        </div>

        <div className="inspect-lab-grid">
          {/* Left: Knife Selector */}
          <div className="lab-selector-panel">
            <h3 className="lab-panel-title">Pichoqni Tanlang ({knives.length})</h3>
            <div className="lab-knife-list">
              {knives.map((k) => (
                <button
                  key={k.id}
                  className={`lab-knife-option ${k.id === activeKnife.id ? 'selected' : ''}`}
                  onClick={() => onSelectKnife(k.id)}
                >
                  <span
                    className="lab-option-dot"
                    style={{ background: k.bladeColor }}
                  />
                  <div className="lab-option-meta">
                    <span className="lab-option-name">{k.name}</span>
                    <span className="lab-option-sub">{k.typeLabel} · {k.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Center/Right: Interactive WebGL 3D Viewport */}
          <div className="lab-viewport-panel">
            <div className="lab-canvas-stage">
              <div className="lab-hud-top">
                <span className="lab-hud-badge">{activeKnife.typeLabel} · WEBGL 3D</span>
                <span className="lab-hud-coords">
                  X: {rotStats.x}° · Y: {rotStats.y}° · ZOOM: {rotStats.zoom}%
                </span>
              </div>

              <Knife3DViewer
                knife={activeKnife}
                trickTrigger={trickTrigger}
                autoRotate={autoSpin}
                showGrid={wireframeGrid}
                height={420}
                onRotationChange={setRotStats}
              />

              <div className="lab-drag-hint">
                🖱️ Haqiqiy 3D fazoda aylantirish uchun ushlab torting · Scroll = Zoom
              </div>
            </div>

            {/* Lab Controls */}
            <div className="lab-controls-bar">
              <button
                className="lab-ctrl-btn primary"
                onClick={() => setTrickTrigger((t) => t + 1)}
              >
                {animLabel}
              </button>
              <button
                className={`lab-ctrl-btn ${autoSpin ? 'active' : ''}`}
                onClick={() => setAutoSpin((v) => !v)}
              >
                🔄 Avto Aylantirish
              </button>
              <button
                className={`lab-ctrl-btn ${wireframeGrid ? 'active' : ''}`}
                onClick={() => setWireframeGrid((v) => !v)}
              >
                📐 3D To‘r
              </button>
            </div>

            {/* Selected Knife Specs */}
            <div className="lab-specs-strip">
              <div className="lab-spec-item">
                <span className="spec-k">PO‘LAT</span>
                <span className="spec-v">{activeKnife.steel}</span>
              </div>
              <div className="lab-spec-item">
                <span className="spec-k">OG‘IRLIK</span>
                <span className="spec-v">{activeKnife.weight}</span>
              </div>
              <div className="lab-spec-item">
                <span className="spec-k">UZUNLIK</span>
                <span className="spec-v">{activeKnife.length}</span>
              </div>
              <div className="lab-spec-item">
                <span className="spec-k">NARX</span>
                <span className="spec-v accent">{activeKnife.price}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN CONTENT WRAPPER (Consumes ThemeContext)
// ═══════════════════════════════════════════════════════════════
function AppContent() {
  const { darkMode } = useTheme();
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedLabKnifeId, setSelectedLabKnifeId] = useState(KNIVES_CATALOG[0].id);

  const filteredKnives = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? KNIVES_CATALOG
        : KNIVES_CATALOG.filter((k) => k.type === activeCategory);

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.numericPrice - b.numericPrice);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.numericPrice - a.numericPrice);
    }
    return base;
  }, [activeCategory, sortBy]);

  const butterflyKnives = useMemo(() => KNIVES_CATALOG.filter((k) => k.type === 'butterfly'), []);
  const karambitKnives = useMemo(() => KNIVES_CATALOG.filter((k) => k.type === 'karambit'), []);
  const m9Knives = useMemo(() => KNIVES_CATALOG.filter((k) => k.type === 'm9-bayonet'), []);
  const skeletonKnives = useMemo(() => KNIVES_CATALOG.filter((k) => k.type === 'skeleton'), []);

  const jumpToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={`app-shell ${darkMode ? 'app-dark' : 'app-light'}`}>
      <Header />

      <main className="app-main">
        {/* ── HERO SECTION ──────────────────────────────────── */}
        <section id="home" className="hero-section">
          <div className="hero-bg-grid" />
          <div className="hero-radial-glow" />

          <div className="section-container hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                <span>UNDERGROUND ELITE COLLECTION</span>
              </div>

              <h1 className="hero-title">
                <span className="hero-title-x">X KNIFES</span>
                <span className="hero-title-sub">
                  PO‘LAT, BALANS VA <span className="text-accent">3D SAN’AT</span>
                </span>
              </h1>

              <p className="hero-description">
                Faqat eng sara 4 ta afsonaviy pichoq turi: <strong>Butterfly Knife</strong>,{' '}
                <strong>Karambit</strong>, <strong>M9 Bayonet</strong> va{' '}
                <strong>Skeleton Knife</strong>. Har bir modelni 3D rejimda qo‘lda aylantirib
                tekshiring.
              </p>

              <div className="hero-cta-group">
                <button className="cta-primary" onClick={() => jumpToSection('collection')}>
                  <span>KOLLEKSIYANI KO‘RISH</span>
                  <span className="cta-arrow">→</span>
                </button>
                <button className="cta-secondary" onClick={() => jumpToSection('inspect')}>
                  <span>🔍 3D INSPECT LAB</span>
                </button>
              </div>

              <div className="hero-metrics">
                <div className="metric-pill">
                  <span className="metric-val">4 TUR</span>
                  <span className="metric-lbl">Eksklyuziv Pichoqlar</span>
                </div>
                <div className="metric-pill">
                  <span className="metric-val">360°</span>
                  <span className="metric-lbl">3D Qo‘lda Aylantirish</span>
                </div>
                <div className="metric-pill">
                  <span className="metric-val">M390</span>
                  <span className="metric-lbl">Premium Po‘lat</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <HeroButterfly3D onOpenInspect={() => jumpToSection('inspect')} />
            </div>
          </div>
        </section>

        {/* ── INTERACTIVE FILTERED COLLECTION ───────────────── */}
        <section id="collection" className="collection-section">
          <div className="section-container">
            <div className="section-header">
              <span className="section-kicker">X KNIFES ARSENAL</span>
              <h2 className="section-title">ELITA KOLLEKSIYASI</h2>
              <p className="section-subtitle">
                Butterfly, Karambit, M9 Bayonet va Skeleton pichoqlarini saralang va 3D inspect qiling.
              </p>
            </div>

            <div className="filter-toolbar">
              <div className="category-tabs">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    className={`category-tab ${activeCategory === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(tab.id)}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="sort-control">
                <label htmlFor="sortSelect">Saralash:</label>
                <select
                  id="sortSelect"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Tavsiya etilgan</option>
                  <option value="price-asc">Narx: Arzondan Qimmatga</option>
                  <option value="price-desc">Narx: Qimmatdan Arzonga</option>
                </select>
              </div>
            </div>

            <div className="products-grid">
              {filteredKnives.map((knife, index) => (
                <ProductCard key={knife.id} knife={knife} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* ── DEDICATED 3D INSPECT LAB ──────────────────────── */}
        <InspectLabSection
          knives={KNIVES_CATALOG}
          selectedKnifeId={selectedLabKnifeId}
          onSelectKnife={setSelectedLabKnifeId}
        />

        {/* ── BUTTERFLY SECTION ─────────────────────────────── */}
        <section id="butterfly" className="category-showcase-section">
          <div className="section-container">
            <div className="showcase-banner butterfly-banner">
              <div>
                <span className="section-kicker">01 · BALISONG SERIES</span>
                <h2 className="section-title">🦋 BUTTERFLY KNIFE</h2>
                <p className="section-subtitle">
                  Ikki tutqichli mukammal balans va tezkor flip animatsiyalari uchun yaratilgan.
                </p>
              </div>
            </div>
            <div className="products-grid">
              {butterflyKnives.map((knife, idx) => (
                <ProductCard key={knife.id} knife={knife} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ── KARAMBIT SECTION ──────────────────────────────── */}
        <section id="karambit" className="category-showcase-section">
          <div className="section-container">
            <div className="showcase-banner karambit-banner">
              <div>
                <span className="section-kicker">02 · CURVED CLAW SERIES</span>
                <h2 className="section-title">⚔️ KARAMBIT</h2>
                <p className="section-subtitle">
                  Yo‘lbars tirnog‘i shaklidagi tig‘ va barmoq halqasi bilan 360° aylanish texnikasi.
                </p>
              </div>
            </div>
            <div className="products-grid">
              {karambitKnives.map((knife, idx) => (
                <ProductCard key={knife.id} knife={knife} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ── M9 BAYONET SECTION ────────────────────────────── */}
        <section id="m9-bayonet" className="category-showcase-section">
          <div className="section-container">
            <div className="showcase-banner m9-banner">
              <div>
                <span className="section-kicker">03 · TACTICAL BAYONET</span>
                <h2 className="section-title">🗡️ M9 BAYONET</h2>
                <p className="section-subtitle">
                  Kuchli taktik geometriya, mustahkam po‘lat va yuqori aniqlikdagi zarba kuchi.
                </p>
              </div>
            </div>
            <div className="products-grid">
              {m9Knives.map((knife, idx) => (
                <ProductCard key={knife.id} knife={knife} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ── SKELETON SECTION ──────────────────────────────── */}
        <section id="skeleton" className="category-showcase-section">
          <div className="section-container">
            <div className="showcase-banner skeleton-banner">
              <div>
                <span className="section-kicker">04 · ULTRA-LIGHT FORGE</span>
                <h2 className="section-title">💀 SKELETON KNIFE</h2>
                <p className="section-subtitle">
                  Yaxlit po‘latdan kesib ishlangan ultra-yengil va aerodinamik skelet dizayn.
                </p>
              </div>
            </div>
            <div className="products-grid">
              {skeletonKnives.map((knife, idx) => (
                <ProductCard key={knife.id} knife={knife} index={idx} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <AppContent />
      </FavoritesProvider>
    </ThemeProvider>
  );
}

import { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react';
import './Header.css';

/* ═══════════════════════════════════════════════════════════════
   X KNIFES — Header Component
   Cinematic mafia-style intro + sticky navigation + mobile menu
   + Dark/Light Mode + Favorites system
   ═══════════════════════════════════════════════════════════════ */

// ─── Theme Context (export for other components) ─────────────
export const ThemeContext = createContext();
export const FavoritesContext = createContext();

// ─── Theme Provider ─────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('xknifes-theme');
    return saved ? saved === 'dark' : true; // default dark
  });

  useEffect(() => {
    localStorage.setItem('xknifes-theme', darkMode ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    document.body.className = darkMode ? 'theme-dark' : 'theme-light';
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Favorites Provider ─────────────────────────────────────
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('xknifes-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('xknifes-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (item) => {
    setFavorites((prev) => {
      if (prev.find((f) => f.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  const toggleFavorite = (item) => {
    if (isFavorite(item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  const clearFavorites = () => setFavorites([]);

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite, clearFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

// ─── Custom Hooks ───────────────────────────────────────────
export const useTheme = () => useContext(ThemeContext);
export const useFavorites = () => useContext(FavoritesContext);

// ─── Knife SVG icon used in logo & decorations ───────────────
const KnifeSVG = ({ className = '', size = 32, color = '#ff2d2d' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8 56L56 8"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M56 8C56 8 48 4 40 12L12 40C4 48 8 56 8 56"
      fill={color}
      fillOpacity="0.15"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M36 16L48 28"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeOpacity="0.6"
    />
    <path
      d="M28 24L40 36"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeOpacity="0.4"
    />
    <circle cx="10" cy="54" r="3" fill={color} fillOpacity="0.8" />
    <path
      d="M6 58L4 60"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M5 55L3 57"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

// ─── Skull crossbones SVG for mafia intro ────────────────────
const SkullSVG = ({ className = '' }) => (
  <svg
    className={className}
    width="80"
    height="80"
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <ellipse cx="50" cy="40" rx="30" ry="32" stroke="#ff2d2d" strokeWidth="2" fill="none" />
    <circle cx="38" cy="36" r="8" fill="#ff2d2d" fillOpacity="0.3" stroke="#ff2d2d" strokeWidth="1.5" />
    <circle cx="62" cy="36" r="8" fill="#ff2d2d" fillOpacity="0.3" stroke="#ff2d2d" strokeWidth="1.5" />
    <path d="M44 52L50 60L56 52" stroke="#ff2d2d" strokeWidth="1.5" fill="none" />
    <path d="M42 65Q50 72 58 65" stroke="#ff2d2d" strokeWidth="1.5" fill="none" />
    <line x1="20" y1="80" x2="80" y2="20" stroke="#ff2d2d" strokeWidth="2" strokeLinecap="round" />
    <line x1="20" y1="20" x2="80" y2="80" stroke="#ff2d2d" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// ─── Sun/Moon icons for theme toggle ────────────────────────
const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

// ─── Heart icon for favorites ───────────────────────────────
const HeartIcon = ({ filled = false }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? '#ff2d2d' : 'none'} stroke={filled ? '#ff2d2d' : 'currentColor'} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
);

// ─── X Logo component with animation ────────────────────────
const XLogo = ({ isVisible }) => (
  <div className={`x-logo-container ${isVisible ? 'x-logo-visible' : ''}`}>
    <div className="x-logo-glow" />
    <div className="x-logo-letter">
      <span className="x-logo-x">X</span>
      <KnifeSVG className="x-logo-knife-icon" size={24} />
    </div>
    <div className="x-logo-text">
      <span className="x-logo-knifes">KNIFES</span>
      <span className="x-logo-tagline">ELITE BLADE COLLECTION</span>
    </div>
  </div>
);

// ─── Navigation links data ──────────────────────────────────
const NAV_LINKS = [
  { id: 'home', label: 'BOSH SAHIFA', href: '#home', icon: '🏠' },
  { id: 'collection', label: 'KOLLEKSIYA', href: '#collection', icon: '🔪' },
  { id: 'butterfly', label: 'BUTTERFLY', href: '#butterfly', icon: '🦋' },
  { id: 'karambit', label: 'KARAMBIT', href: '#karambit', icon: '⚔️' },
  { id: 'm9-bayonet', label: 'M9 BAYONET', href: '#m9-bayonet', icon: '🗡️' },
  { id: 'skeleton', label: 'SKELETON', href: '#skeleton', icon: '💀' },
  { id: 'inspect', label: '3D INSPECT', href: '#inspect', icon: '🔍' },
  { id: 'contact', label: 'ALOQA', href: '#contact', icon: '📞' },
];

// ─── Particle class for intro effect ────────────────────────
class Particle {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 1.5;
    this.speedY = (Math.random() - 0.5) * 1.5;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.life = Math.random() * 200 + 100;
    this.maxLife = this.life;
    this.color = Math.random() > 0.7 ? '#ff2d2d' : '#ffffff';
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life--;
    this.opacity = (this.life / this.maxLife) * 0.5;
    if (
      this.life <= 0 ||
      this.x < 0 ||
      this.x > this.canvas.width ||
      this.y < 0 ||
      this.y > this.canvas.height
    ) {
      this.reset();
    }
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// ─── Spark class for knife slash effect ─────────────────────
class Spark {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 3 + 1;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    this.speedX = Math.cos(angle) * speed;
    this.speedY = Math.sin(angle) * speed;
    this.opacity = 1;
    this.decay = Math.random() * 0.03 + 0.02;
    this.color = Math.random() > 0.5 ? '#ff2d2d' : '#ff6b35';
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.speedX *= 0.98;
    this.speedY *= 0.98;
    this.speedY += 0.1;
    this.opacity -= this.decay;
    this.size *= 0.99;
  }

  draw(ctx) {
    if (this.opacity <= 0) return;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// ═══════════════════════════════════════════════════════════════
// MAIN HEADER COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function Header() {
  // ── Context ────────────────────────────────────────────────
  const { darkMode, toggleTheme } = useTheme();
  const { favorites } = useFavorites();

  // ── State ──────────────────────────────────────────────────
  const [introPhase, setIntroPhase] = useState(0);
  const [introComplete, setIntroComplete] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [headerVisible, setHeaderVisible] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoveredLink, setHoveredLink] = useState(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [introSkipped, setIntroSkipped] = useState(false);
  const [favPanelOpen, setFavPanelOpen] = useState(false);
  const [themeAnimating, setThemeAnimating] = useState(false);

  // ── Refs ───────────────────────────────────────────────────
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const sparksRef = useRef([]);
  const animFrameRef = useRef(null);
  const headerRef = useRef(null);
  const introRef = useRef(null);
  const glitchIntervalRef = useRef(null);
  const searchInputRef = useRef(null);
  const favPanelRef = useRef(null);

  // ── Theme toggle with animation ───────────────────────────
  const handleThemeToggle = () => {
    setThemeAnimating(true);
    toggleTheme();
    setTimeout(() => setThemeAnimating(false), 600);
  };

  // ── Close favorites panel on outside click ────────────────
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (favPanelRef.current && !favPanelRef.current.contains(e.target)) {
        setFavPanelOpen(false);
      }
    };
    if (favPanelOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [favPanelOpen]);

  // ── Skip intro handler ────────────────────────────────────
  const skipIntro = useCallback(() => {
    if (introComplete) return;
    setIntroSkipped(true);
    setIntroPhase(10);
    setTimeout(() => {
      setIntroComplete(true);
      setHeaderVisible(true);
    }, 300);
  }, [introComplete]);

  // ── Intro animation sequence ──────────────────────────────
  useEffect(() => {
    if (introSkipped) return;

    const timers = [];

    // Phase 1: Black screen with text appearing
    timers.push(setTimeout(() => setIntroPhase(1), 500));

    // Phase 2: Skull appears
    timers.push(setTimeout(() => setIntroPhase(2), 1500));

    // Phase 3: X KNIFES text glitch reveal
    timers.push(setTimeout(() => setIntroPhase(3), 2800));

    // Phase 4: Knife slash across screen
    timers.push(setTimeout(() => setIntroPhase(4), 4000));

    // Phase 5: Sparks and particles
    timers.push(setTimeout(() => setIntroPhase(5), 4500));

    // Phase 6: "Welcome to the underground" text
    timers.push(setTimeout(() => setIntroPhase(6), 5200));

    // Phase 7: Fade out intro
    timers.push(setTimeout(() => setIntroPhase(7), 6500));

    // Phase 8: Intro fully complete
    timers.push(setTimeout(() => {
      setIntroComplete(true);
      setHeaderVisible(true);
    }, 7500));

    return () => timers.forEach(clearTimeout);
  }, [introSkipped]);

  // ── Canvas particle system for intro ──────────────────────
  useEffect(() => {
    if (introComplete || introPhase < 2) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 80; i++) {
        particlesRef.current.push(new Particle(canvas));
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      sparksRef.current = sparksRef.current.filter((s) => s.opacity > 0);
      sparksRef.current.forEach((s) => {
        s.update();
        s.draw(ctx);
      });

      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x;
          const dy = particlesRef.current[i].y - particlesRef.current[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
            ctx.strokeStyle = '#ff2d2d';
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [introComplete, introPhase]);

  // ── Spawn sparks at knife slash phase ─────────────────────
  useEffect(() => {
    if (introPhase === 4 || introPhase === 5) {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      for (let i = 0; i < 50; i++) {
        sparksRef.current.push(new Spark(centerX, centerY));
      }
    }
  }, [introPhase]);

  // ── Scroll handler ────────────────────────────────────────
  useEffect(() => {
    if (!introComplete) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0;

      setScrolled(currentScrollY > 50);
      setScrollProgress(progress);

      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setHeaderHidden(true);
      } else {
        setHeaderHidden(false);
      }
      setLastScrollY(currentScrollY);

      const sections = NAV_LINKS.map((link) => link.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveLink(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [introComplete, lastScrollY]);

  // ── Glitch effect interval ────────────────────────────────
  useEffect(() => {
    if (!introComplete) return;

    glitchIntervalRef.current = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 5000);

    return () => clearInterval(glitchIntervalRef.current);
  }, [introComplete]);

  // ── Cursor tracker for hover effects ──────────────────────
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // ── Focus search input when opened ────────────────────────
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // ── Close mobile menu on resize ───────────────────────────
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ── Keyboard handler ─────────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setFavPanelOpen(false);
      }
      if (!introComplete && (e.key === 'Enter' || e.key === ' ')) {
        skipIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [introComplete, skipIntro]);

  // ── Smooth scroll to section ──────────────────────────────
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveLink(targetId);
    }
    setMobileMenuOpen(false);
  };

  // ── Search handler ────────────────────────────────────────
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchedLink = NAV_LINKS.find(
        (link) =>
          link.label.toLowerCase().includes(q) ||
          link.id.toLowerCase().includes(q)
      );
      if (matchedLink) {
        const el = document.getElementById(matchedLink.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  // ═════════════════════════════════════════════════════════
  // RENDER — INTRO OVERLAY
  // ═════════════════════════════════════════════════════════
  const renderIntro = () => {
    if (introComplete) return null;

    return (
      <div
        className={`intro-overlay ${introPhase >= 7 ? 'intro-fade-out' : ''}`}
        ref={introRef}
        onClick={skipIntro}
      >
        <canvas ref={canvasRef} className="intro-canvas" />

        <button className="intro-skip-btn" onClick={skipIntro}>
          <span>O'TKAZIB YUBORISH</span>
          <span className="skip-icon">⏭</span>
        </button>

        {/* Phase 1: "In a world of blades..." text */}
        <div className={`intro-text-phase1 ${introPhase >= 1 ? 'visible' : ''}`}>
          <div className="intro-typewriter">
            <span className="intro-dot">●</span>
            <span>Pichoqlar dunyosiga xush kelibsiz...</span>
          </div>
        </div>

        {/* Phase 2: Skull icon */}
        <div className={`intro-skull ${introPhase >= 2 ? 'visible' : ''}`}>
          <SkullSVG className="skull-svg" />
          <div className="skull-pulse" />
        </div>

        {/* Phase 3: X KNIFES glitch text */}
        <div className={`intro-brand ${introPhase >= 3 ? 'visible' : ''}`}>
          <div className="intro-brand-glitch" data-text="X KNIFES">
            <span className="glitch-layer glitch-1">X KNIFES</span>
            <span className="glitch-layer glitch-2">X KNIFES</span>
            <span className="glitch-layer glitch-main">X KNIFES</span>
          </div>
          <div className="intro-brand-sub">ELITE BLADE COLLECTION</div>
        </div>

        {/* Phase 4: Knife slash line */}
        <div className={`intro-slash ${introPhase >= 4 ? 'visible' : ''}`}>
          <div className="slash-line" />
          <div className="slash-glow" />
        </div>

        {/* Phase 5: Explosion effect */}
        <div className={`intro-explosion ${introPhase >= 5 ? 'visible' : ''}`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="explosion-particle"
              style={{
                '--angle': `${i * 30}deg`,
                '--delay': `${i * 0.05}s`,
                '--distance': `${80 + Math.random() * 120}px`,
              }}
            />
          ))}
        </div>

        {/* Phase 6: Welcome text */}
        <div className={`intro-welcome ${introPhase >= 6 ? 'visible' : ''}`}>
          <div className="welcome-line" />
          <p className="welcome-text">UNDERGROUND BLADE MARKET</p>
          <div className="welcome-line" />
        </div>

        <div className="intro-vignette" />
        <div className="intro-scanlines" />
      </div>
    );
  };

  // ═════════════════════════════════════════════════════════
  // RENDER — FAVORITES PANEL
  // ═════════════════════════════════════════════════════════
  const renderFavoritesPanel = () => (
    <div
      ref={favPanelRef}
      className={`favorites-panel ${favPanelOpen ? 'favorites-panel-open' : ''}`}
    >
      <div className="favorites-panel-header">
        <h3 className="favorites-panel-title">
          <HeartIcon filled={true} />
          <span>Sevimlilar</span>
          <span className="favorites-count-badge">{favorites.length}</span>
        </h3>
        <button
          className="favorites-panel-close"
          onClick={() => setFavPanelOpen(false)}
        >
          ✕
        </button>
      </div>

      <div className="favorites-panel-body">
        {favorites.length === 0 ? (
          <div className="favorites-empty">
            <div className="favorites-empty-icon">
              <HeartIcon filled={false} />
            </div>
            <p className="favorites-empty-text">Hali sevimlilar yo'q</p>
            <p className="favorites-empty-sub">
              Mahsulotlardagi ♥ tugmasini bosib qo'shing
            </p>
          </div>
        ) : (
          <ul className="favorites-list">
            {favorites.map((item, index) => (
              <li
                key={item.id}
                className="favorites-item"
                style={{ '--fav-index': index }}
              >
                <div className="favorites-item-image">
                  <div
                    className="favorites-item-color"
                    style={{ background: item.gradient || 'linear-gradient(135deg, #ff2d2d, #1a1a2e)' }}
                  />
                </div>
                <div className="favorites-item-info">
                  <span className="favorites-item-name">{item.name}</span>
                  <span className="favorites-item-type">{item.type}</span>
                  <span className="favorites-item-price">{item.price}</span>
                </div>
                <button
                  className="favorites-item-remove"
                  onClick={() => {
                    const { toggleFavorite } = useFavorites();
                    toggleFavorite(item);
                  }}
                  title="Olib tashlash"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {favorites.length > 0 && (
        <div className="favorites-panel-footer">
          <span className="favorites-total">Jami: {favorites.length} ta pichoq</span>
        </div>
      )}
    </div>
  );

  // ═════════════════════════════════════════════════════════
  // RENDER — HEADER NAVIGATION
  // ═════════════════════════════════════════════════════════
  return (
    <>
      {renderIntro()}

      {/* Theme transition overlay */}
      {themeAnimating && (
        <div className={`theme-transition-overlay ${darkMode ? 'theme-to-dark' : 'theme-to-light'}`} />
      )}

      <header
        ref={headerRef}
        className={`
          header
          ${headerVisible ? 'header-visible' : ''}
          ${scrolled ? 'header-scrolled' : ''}
          ${headerHidden ? 'header-hidden' : ''}
          ${glitchActive ? 'header-glitch' : ''}
          ${darkMode ? 'header-dark' : 'header-light'}
        `}
      >
        {/* Scroll progress bar */}
        <div className="header-progress-bar">
          <div
            className="header-progress-fill"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="header-inner">
          {/* ── Logo ─────────────────────────────────── */}
          <a href="#home" className="header-logo" onClick={(e) => scrollToSection(e, '#home')}>
            <XLogo isVisible={headerVisible} />
          </a>

          {/* ── Desktop Navigation ───────────────────── */}
          <nav className="header-nav desktop-nav">
            <ul className="nav-list">
              {NAV_LINKS.map((link, index) => (
                <li
                  key={link.id}
                  className="nav-item"
                  style={{ '--nav-index': index }}
                >
                  <a
                    href={link.href}
                    className={`nav-link ${activeLink === link.id ? 'nav-link-active' : ''}`}
                    onClick={(e) => scrollToSection(e, link.href)}
                    onMouseEnter={() => setHoveredLink(link.id)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <span className="nav-link-icon">{link.icon}</span>
                    <span className="nav-link-text">{link.label}</span>
                    <span className="nav-link-underline" />
                    {hoveredLink === link.id && (
                      <span className="nav-link-glow" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Header Actions ───────────────────────── */}
          <div className="header-actions">
            {/* Dark / Light Mode Toggle */}
            <button
              className={`header-action-btn theme-toggle-btn ${themeAnimating ? 'theme-toggling' : ''}`}
              onClick={handleThemeToggle}
              aria-label={darkMode ? 'Yorug\' rejim' : 'Qorong\'i rejim'}
              title={darkMode ? 'Yorug\' rejim' : 'Qorong\'i rejim'}
            >
              <span className={`theme-icon-wrapper ${darkMode ? 'show-sun' : 'show-moon'}`}>
                <span className="theme-icon theme-icon-sun"><SunIcon /></span>
                <span className="theme-icon theme-icon-moon"><MoonIcon /></span>
              </span>
            </button>

            {/* Favorites */}
            <button
              className={`header-action-btn favorites-btn ${favPanelOpen ? 'active' : ''}`}
              onClick={() => setFavPanelOpen(!favPanelOpen)}
              aria-label="Sevimlilar"
              title="Sevimlilar"
            >
              <HeartIcon filled={favorites.length > 0} />
              {favorites.length > 0 && (
                <span className="favorites-badge">{favorites.length}</span>
              )}
            </button>

            {/* Search */}
            <button
              className={`header-action-btn search-btn ${searchOpen ? 'active' : ''}`}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Qidirish"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>

            {/* Cart */}
            <button className="header-action-btn cart-btn" aria-label="Savatcha">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className={`header-action-btn hamburger-btn ${mobileMenuOpen ? 'hamburger-open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menyu"
            >
              <span className="hamburger-line hamburger-line-1" />
              <span className="hamburger-line hamburger-line-2" />
              <span className="hamburger-line hamburger-line-3" />
            </button>
          </div>
        </div>

        {/* ── Favorites Panel ─────────────────────────── */}
        {renderFavoritesPanel()}

        {/* ── Search Overlay ──────────────────────────── */}
        <div className={`search-overlay ${searchOpen ? 'search-open' : ''}`}>
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <svg className="search-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                className="search-input"
                placeholder="Pichoq qidirish... (butterfly, karambit, m9...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                className="search-close"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
              >
                ✕
              </button>
            </div>
            <div className="search-suggestions">
              <span className="search-suggestion" onClick={() => { setSearchQuery('butterfly'); }}>
                🦋 Butterfly Knife
              </span>
              <span className="search-suggestion" onClick={() => { setSearchQuery('karambit'); }}>
                ⚔️ Karambit
              </span>
              <span className="search-suggestion" onClick={() => { setSearchQuery('m9'); }}>
                🗡️ M9 Bayonet
              </span>
              <span className="search-suggestion" onClick={() => { setSearchQuery('skeleton'); }}>
                💀 Skeleton
              </span>
            </div>
          </form>
        </div>

        {/* ── Mobile Menu ─────────────────────────────── */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
          <div className="mobile-menu-bg" onClick={() => setMobileMenuOpen(false)} />
          <div className="mobile-menu-content">
            <div className="mobile-menu-header">
              <XLogo isVisible={true} />
              <button
                className="mobile-close-btn"
                onClick={() => setMobileMenuOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Theme toggle in mobile menu */}
            <div className="mobile-theme-toggle">
              <span className="mobile-theme-label">
                {darkMode ? '🌙 Qorong\'i rejim' : '☀️ Yorug\' rejim'}
              </span>
              <button
                className={`mobile-theme-switch ${darkMode ? 'switch-dark' : 'switch-light'}`}
                onClick={handleThemeToggle}
              >
                <span className="switch-thumb" />
              </button>
            </div>

            <nav className="mobile-nav">
              <ul className="mobile-nav-list">
                {NAV_LINKS.map((link, index) => (
                  <li
                    key={link.id}
                    className={`mobile-nav-item ${mobileMenuOpen ? 'mobile-nav-item-visible' : ''}`}
                    style={{ '--mobile-index': index }}
                  >
                    <a
                      href={link.href}
                      className={`mobile-nav-link ${activeLink === link.id ? 'mobile-nav-active' : ''}`}
                      onClick={(e) => scrollToSection(e, link.href)}
                    >
                      <span className="mobile-nav-icon">{link.icon}</span>
                      <span className="mobile-nav-text">{link.label}</span>
                      <span className="mobile-nav-arrow">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Favorites in mobile menu */}
            {favorites.length > 0 && (
              <div className="mobile-favorites-section">
                <h4 className="mobile-favorites-title">
                  <HeartIcon filled={true} />
                  <span>Sevimlilar ({favorites.length})</span>
                </h4>
                <div className="mobile-favorites-list">
                  {favorites.slice(0, 3).map((item) => (
                    <div key={item.id} className="mobile-fav-item">
                      <span className="mobile-fav-name">{item.name}</span>
                      <span className="mobile-fav-price">{item.price}</span>
                    </div>
                  ))}
                  {favorites.length > 3 && (
                    <span className="mobile-fav-more">+{favorites.length - 3} ta yana</span>
                  )}
                </div>
              </div>
            )}

            <div className="mobile-menu-footer">
              <div className="mobile-social-links">
                <a href="#" className="mobile-social-link" aria-label="Telegram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.12.098.153.228.168.332.016.104.035.323.02.498z"/>
                  </svg>
                </a>
                <a href="#" className="mobile-social-link" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a href="#" className="mobile-social-link" aria-label="YouTube">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
              <p className="mobile-copyright">© 2024 X KNIFES. Barcha huquqlar himoyalangan.</p>
            </div>
          </div>
        </div>

        {/* ── Decorative elements ─────────────────────── */}
        <div className="header-knife-decoration header-knife-left">
          <KnifeSVG size={18} color="rgba(255, 45, 45, 0.3)" />
        </div>
        <div className="header-knife-decoration header-knife-right">
          <KnifeSVG size={18} color="rgba(255, 45, 45, 0.3)" />
        </div>

        {scrolled && (
          <div
            className="header-cursor-glow"
            style={{
              left: cursorPos.x,
              top: cursorPos.y - (headerRef.current?.getBoundingClientRect().top || 0),
            }}
          />
        )}
      </header>

      {introComplete && <div className="header-spacer" />}
    </>
  );
}

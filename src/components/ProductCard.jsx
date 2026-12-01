import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useFavorites } from './Header';
import Knife3DViewer from './Knife3DViewer';
import './ProductCard.css';

/* ═══════════════════════════════════════════════════════════════
   X KNIFES — ProductCard Component
   3D Inspect · Knife Animations · Butterfly Flip · Karambit Spin
   M9 Bayonet · Skeleton · Interactive 3D rotation · Favorites
   ═══════════════════════════════════════════════════════════════ */

// ─── Heart Icon ──────────────────────────────────────────────
const HeartIcon = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? '#ff2d2d' : 'none'} stroke={filled ? '#ff2d2d' : 'currentColor'} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
);

// ─── 3D Rotate Icon ─────────────────────────────────────────
const Rotate3DIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10" />
    <path d="M22 12c0-1.66-.67-3.16-1.76-4.24" />
    <polyline points="22 2 22 8 16 8" />
  </svg>
);

// ─── Eye Icon ───────────────────────────────────────────────
const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

// ─── Cart Icon ──────────────────────────────────────────────
const CartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// BUTTERFLY KNIFE SVG — with flip animation handles
// ═══════════════════════════════════════════════════════════════
const ButterflyKnifeSVG = ({ flipPhase = 0, rotation = { x: 0, y: 0 }, color = '#c0c0c0', accentColor = '#ff2d2d' }) => {
  // flipPhase: 0=closed, 1=opening1, 2=opening2, 3=open, 4=trick1, 5=trick2
  const handleAngle1 = useMemo(() => {
    switch (flipPhase) {
      case 0: return 0;
      case 1: return -60;
      case 2: return -120;
      case 3: return -180;
      case 4: return -240;
      case 5: return -300;
      default: return 0;
    }
  }, [flipPhase]);

  const handleAngle2 = useMemo(() => {
    switch (flipPhase) {
      case 0: return 0;
      case 1: return 40;
      case 2: return 90;
      case 3: return 180;
      case 4: return 220;
      case 5: return 300;
      default: return 0;
    }
  }, [flipPhase]);

  return (
    <svg
      viewBox="0 0 300 500"
      className="knife-svg butterfly-knife-svg"
      style={{
        transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
      }}
    >
      <defs>
        <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
        <linearGradient id="handleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2a2a3a" />
          <stop offset="50%" stopColor="#3a3a4a" />
          <stop offset="100%" stopColor="#2a2a3a" />
        </linearGradient>
        <filter id="knifeShadow">
          <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="rgba(0,0,0,0.5)" />
        </filter>
        <filter id="bladeShine">
          <feSpecularLighting result="specOut" specularExponent="30" lightingColor="#ffffff">
            <fePointLight x="150" y="100" z="200" />
          </feSpecularLighting>
          <feComposite in="SourceGraphic" in2="specOut" operator="arithmetic" k1="0" k2="1" k3="0.3" k4="0" />
        </filter>
      </defs>

      {/* Blade */}
      <g filter="url(#knifeShadow)">
        <path
          d="M140 80 L160 80 L165 60 L170 40 L160 10 L150 5 L140 10 L130 40 L135 60 Z"
          fill="url(#bladeGrad)"
          stroke={color}
          strokeWidth="1"
          opacity="0.95"
        />
        {/* Blade edge highlight */}
        <path
          d="M148 15 L150 75"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Blade fuller */}
        <path
          d="M145 25 L145 65"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M155 25 L155 65"
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Tang / pivot area */}
      <rect x="142" y="78" width="16" height="12" rx="2" fill="#444" stroke="#555" strokeWidth="1" />
      <circle cx="150" cy="84" r="4" fill="#333" stroke="#666" strokeWidth="1" />

      {/* Handle 1 (safe handle) — rotates around pivot */}
      <g
        style={{
          transformOrigin: '150px 84px',
          transform: `rotate(${handleAngle1}deg)`,
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <rect x="138" y="90" width="24" height="150" rx="4" fill="url(#handleGrad)" stroke="#555" strokeWidth="1" />
        {/* Handle texture lines */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`h1-${i}`}
            x1="140"
            y1={100 + i * 11}
            x2="160"
            y2={100 + i * 11}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}
        {/* Handle accent screws */}
        <circle cx="150" cy="105" r="2.5" fill={accentColor} opacity="0.8" />
        <circle cx="150" cy="225" r="2.5" fill={accentColor} opacity="0.8" />
        {/* Handle latch */}
        <rect x="146" y="232" width="8" height="12" rx="2" fill="#555" stroke="#666" strokeWidth="0.5" />
      </g>

      {/* Handle 2 (bite handle) — rotates around pivot */}
      <g
        style={{
          transformOrigin: '150px 84px',
          transform: `rotate(${handleAngle2}deg)`,
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <rect x="138" y="90" width="24" height="150" rx="4" fill="url(#handleGrad)" stroke="#555" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`h2-${i}`}
            x1="140"
            y1={100 + i * 11}
            x2="160"
            y2={100 + i * 11}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}
        <circle cx="150" cy="105" r="2.5" fill={accentColor} opacity="0.6" />
        <circle cx="150" cy="225" r="2.5" fill={accentColor} opacity="0.6" />
        {/* Bite marker */}
        <circle cx="150" cy="140" r="1.5" fill={accentColor} opacity="0.4" />
      </g>
    </svg>
  );
};

// ═══════════════════════════════════════════════════════════════
// KARAMBIT SVG — curved blade
// ═══════════════════════════════════════════════════════════════
const KarambitSVG = ({ rotation = { x: 0, y: 0 }, spinAngle = 0, color = '#c0c0c0', accentColor = '#ff2d2d' }) => (
  <svg
    viewBox="0 0 300 400"
    className="knife-svg karambit-svg"
    style={{
      transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) rotate(${spinAngle}deg)`,
      transition: 'transform 0.3s ease',
    }}
  >
    <defs>
      <linearGradient id="karambitBlade" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={color} />
        <stop offset="40%" stopColor="#e8e8e8" stopOpacity="0.5" />
        <stop offset="100%" stopColor={color} />
      </linearGradient>
      <linearGradient id="karambitHandle" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1a1a2e" />
        <stop offset="100%" stopColor="#2d2d44" />
      </linearGradient>
    </defs>

    {/* Curved blade */}
    <path
      d="M150 60 Q200 80 220 130 Q240 180 220 220 Q200 250 170 240 Q150 235 145 210 Q140 180 150 150 Q155 130 150 110 Z"
      fill="url(#karambitBlade)"
      stroke={color}
      strokeWidth="1.5"
    />
    {/* Blade edge */}
    <path
      d="M155 70 Q198 90 215 135 Q232 178 215 218"
      fill="none"
      stroke="rgba(255,255,255,0.3)"
      strokeWidth="1"
    />
    {/* Blade inner curve */}
    <path
      d="M150 100 Q160 130 155 170 Q150 200 155 220"
      fill="none"
      stroke="rgba(0,0,0,0.2)"
      strokeWidth="2"
    />

    {/* Guard */}
    <rect x="130" y="230" width="50" height="15" rx="4" fill="#333" stroke="#555" strokeWidth="1" />

    {/* Handle */}
    <path
      d="M135 245 L130 340 Q128 360 140 365 L170 365 Q182 360 180 340 L175 245 Z"
      fill="url(#karambitHandle)"
      stroke="#444"
      strokeWidth="1.5"
    />
    {/* Handle texture */}
    {Array.from({ length: 8 }).map((_, i) => (
      <line
        key={`kh-${i}`}
        x1="136"
        y1={255 + i * 13}
        x2="174"
        y2={255 + i * 13}
        stroke="rgba(255,255,255,0.04)"
        strokeWidth="1"
      />
    ))}
    {/* Accent dots */}
    <circle cx="155" cy="260" r="2" fill={accentColor} opacity="0.7" />
    <circle cx="155" cy="330" r="2" fill={accentColor} opacity="0.7" />

    {/* Finger ring */}
    <ellipse
      cx="155"
      cy="375"
      rx="18"
      ry="16"
      fill="none"
      stroke="#444"
      strokeWidth="5"
    />
    <ellipse
      cx="155"
      cy="375"
      rx="18"
      ry="16"
      fill="none"
      stroke="#555"
      strokeWidth="3"
    />
    <ellipse
      cx="155"
      cy="375"
      rx="12"
      ry="10"
      fill="rgba(0,0,0,0.3)"
    />
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// M9 BAYONET SVG — tactical blade
// ═══════════════════════════════════════════════════════════════
const M9BayonetSVG = ({ rotation = { x: 0, y: 0 }, color = '#a0a0b0', accentColor = '#ff2d2d' }) => (
  <svg
    viewBox="0 0 280 500"
    className="knife-svg m9-bayonet-svg"
    style={{
      transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
    }}
  >
    <defs>
      <linearGradient id="m9Blade" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={color} />
        <stop offset="30%" stopColor="#d0d0e0" />
        <stop offset="70%" stopColor={color} />
        <stop offset="100%" stopColor="#808090" />
      </linearGradient>
      <linearGradient id="m9Handle" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1a1a1a" />
        <stop offset="50%" stopColor="#2a2a2a" />
        <stop offset="100%" stopColor="#1a1a1a" />
      </linearGradient>
    </defs>

    {/* Blade — clip point style */}
    <path
      d="M125 30 L155 30 L165 50 L170 100 L168 180 L160 200 L155 210
         L150 215 L140 215 L130 210 L125 180 L123 100 L120 50 Z"
      fill="url(#m9Blade)"
      stroke="#888"
      strokeWidth="1"
    />
    {/* Clip point */}
    <path
      d="M155 30 L165 50 L170 100"
      fill="none"
      stroke="rgba(255,255,255,0.4)"
      strokeWidth="1"
    />
    {/* Spine */}
    <path
      d="M125 30 L120 50 L123 100"
      fill="none"
      stroke="rgba(0,0,0,0.2)"
      strokeWidth="1.5"
    />
    {/* Fuller */}
    <path
      d="M140 50 L140 180"
      stroke="rgba(0,0,0,0.15)"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M140 50 L140 180"
      stroke="rgba(255,255,255,0.08)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Serrations near handle */}
    {Array.from({ length: 5 }).map((_, i) => (
      <path
        key={`serr-${i}`}
        d={`M125 ${185 + i * 6} L129 ${188 + i * 6} L125 ${191 + i * 6}`}
        fill="none"
        stroke="rgba(0,0,0,0.3)"
        strokeWidth="1"
      />
    ))}

    {/* Guard / crossguard */}
    <rect x="112" y="215" width="66" height="12" rx="3" fill="#333" stroke="#555" strokeWidth="1" />
    <rect x="115" y="218" width="60" height="6" rx="2" fill="#444" />
    {/* Guard ring */}
    <circle cx="118" cy="221" r="6" fill="none" stroke="#555" strokeWidth="2" />
    <circle cx="118" cy="221" r="3" fill="rgba(0,0,0,0.4)" />

    {/* Handle */}
    <path
      d="M125 227 L122 380 Q120 395 132 400 L158 400 Q170 395 168 380 L165 227 Z"
      fill="url(#m9Handle)"
      stroke="#333"
      strokeWidth="1.5"
    />
    {/* Handle grip pattern */}
    {Array.from({ length: 15 }).map((_, i) => (
      <g key={`grip-${i}`}>
        <line
          x1="128"
          y1={237 + i * 10}
          x2="162"
          y2={237 + i * 10}
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="1"
        />
        {i % 3 === 0 && (
          <line
            x1="128"
            y1={237 + i * 10}
            x2="162"
            y2={237 + i * 10}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="0.5"
          />
        )}
      </g>
    ))}
    {/* Handle screws */}
    <circle cx="145" cy="245" r="3" fill="#222" stroke={accentColor} strokeWidth="0.8" opacity="0.8" />
    <circle cx="145" cy="380" r="3" fill="#222" stroke={accentColor} strokeWidth="0.8" opacity="0.8" />

    {/* Pommel */}
    <rect x="128" y="395" width="34" height="10" rx="3" fill="#2a2a2a" stroke="#444" strokeWidth="1" />
    {/* Pommel ring hole */}
    <circle cx="145" cy="412" r="6" fill="none" stroke="#444" strokeWidth="2" />
    <circle cx="145" cy="412" r="3" fill="rgba(0,0,0,0.5)" />
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// SKELETON KNIFE SVG — skeletonized blade
// ═══════════════════════════════════════════════════════════════
const SkeletonKnifeSVG = ({ rotation = { x: 0, y: 0 }, color = '#b0b0c0', accentColor = '#ff2d2d' }) => (
  <svg
    viewBox="0 0 260 480"
    className="knife-svg skeleton-svg"
    style={{
      transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
    }}
  >
    <defs>
      <linearGradient id="skelBlade" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={color} />
        <stop offset="50%" stopColor="#d8d8e8" />
        <stop offset="100%" stopColor={color} />
      </linearGradient>
    </defs>

    {/* Full skeleton body — blade and handle are one piece */}
    <path
      d="M120 20 L150 20 L158 40 L162 80 L160 160 L155 190
         L152 200 L152 210 L155 220 L158 240 L160 300
         L158 360 L155 400 L150 430 L140 440 L125 440
         L115 430 L110 400 L108 360 L106 300 L108 240
         L111 220 L114 210 L114 200 L111 190 L106 160
         L104 80 L108 40 Z"
      fill="url(#skelBlade)"
      stroke="#999"
      strokeWidth="1.5"
    />

    {/* Skeleton cutouts — blade area */}
    <ellipse cx="133" cy="70" rx="8" ry="20" fill="rgba(0,0,0,0.6)" stroke="#888" strokeWidth="1" />
    <ellipse cx="133" cy="130" rx="7" ry="18" fill="rgba(0,0,0,0.6)" stroke="#888" strokeWidth="1" />

    {/* Skeleton cutouts — handle area */}
    <ellipse cx="133" cy="270" rx="10" ry="25" fill="rgba(0,0,0,0.6)" stroke="#888" strokeWidth="1" />
    <ellipse cx="133" cy="340" rx="9" ry="22" fill="rgba(0,0,0,0.6)" stroke="#888" strokeWidth="1" />
    <ellipse cx="133" cy="400" rx="7" ry="15" fill="rgba(0,0,0,0.6)" stroke="#888" strokeWidth="1" />

    {/* Blade edge highlight */}
    <path
      d="M120 25 L108 40 L104 80 L106 160"
      fill="none"
      stroke="rgba(255,255,255,0.3)"
      strokeWidth="1"
    />

    {/* Spine */}
    <path
      d="M150 25 L158 40 L162 80 L160 160"
      fill="none"
      stroke="rgba(0,0,0,0.15)"
      strokeWidth="1.5"
    />

    {/* Center line detail */}
    <line x1="133" y1="30" x2="133" y2="435" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

    {/* Guard groove */}
    <rect x="108" y="195" width="50" height="15" rx="3" fill="none" stroke="#888" strokeWidth="1.5" />

    {/* Accent dots at pivot points */}
    <circle cx="133" cy="205" r="3" fill={accentColor} opacity="0.8" />
    <circle cx="120" cy="205" r="1.5" fill={accentColor} opacity="0.5" />
    <circle cx="146" cy="205" r="1.5" fill={accentColor} opacity="0.5" />

    {/* Pommel hole */}
    <circle cx="133" cy="435" r="5" fill="rgba(0,0,0,0.6)" stroke="#888" strokeWidth="1" />

    {/* Edge serrations */}
    {Array.from({ length: 4 }).map((_, i) => (
      <path
        key={`skel-serr-${i}`}
        d={`M106 ${162 + i * 7} L110 ${165 + i * 7} L106 ${169 + i * 7}`}
        fill="none"
        stroke="rgba(0,0,0,0.2)"
        strokeWidth="1"
      />
    ))}
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// 3D INSPECT MODAL — Real Three.js WebGL Interactive 3D Viewer
// ═══════════════════════════════════════════════════════════════
const InspectModal = ({ knife, onClose }) => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [trickTrigger, setTrickTrigger] = useState(0);
  const [rotStats, setRotStats] = useState({ x: 10, y: 334, zoom: 100 });
  const [showInfo, setShowInfo] = useState(true);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'r' || e.key === 'R') setAutoRotate((p) => !p);
      if (e.key === ' ') {
        e.preventDefault();
        setTrickTrigger((t) => t + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const getAnimLabel = () => {
    switch (knife.type) {
      case 'butterfly': return '🦋 Y2K Balisong Flip';
      case 'karambit': return '⚔️ Finger-Ring Twirl';
      case 'm9-bayonet': return '🗡️ Tactical Draw & Slash';
      case 'skeleton': return '💀 Aerial Throw Spin';
      default: return '▶ Animate';
    }
  };

  return (
    <div className="inspect-modal-overlay" onClick={onClose}>
      <div className="inspect-modal" onClick={(e) => e.stopPropagation()}>
        <button className="inspect-close" onClick={onClose}>✕</button>

        <div className="inspect-title">
          <h2>{knife.name}</h2>
          <span className="inspect-type">{knife.typeLabel} · REAL 3D WEBGL</span>
        </div>

        <div className="inspect-viewport" style={{ width: '100%', height: '100%' }}>
          <Knife3DViewer
            knife={knife}
            trickTrigger={trickTrigger}
            autoRotate={autoRotate}
            showGrid={true}
            height={520}
            onRotationChange={setRotStats}
          />
        </div>

        <div className="inspect-controls">
          <button
            className={`inspect-ctrl-btn ${autoRotate ? 'active' : ''}`}
            onClick={() => setAutoRotate((p) => !p)}
            title="Auto aylantirish (R)"
          >
            <Rotate3DIcon />
            <span>Avto</span>
          </button>

          <button
            className="inspect-ctrl-btn inspect-anim-btn"
            onClick={() => setTrickTrigger((t) => t + 1)}
            title="Real Trick Animatsiya (Space)"
          >
            <span>{getAnimLabel()}</span>
          </button>
        </div>

        {showInfo && (
          <div className="inspect-info">
            <p>🖱️ Sichqoncha bilan 3D aylantiring</p>
            <p>🔍 Scroll bilan kattalashtiring</p>
            <p>⌨️ Space — real trick animatsiya</p>
            <p>R — avto aylantirish</p>
            <button className="inspect-info-close" onClick={() => setShowInfo(false)}>Tushundim</button>
          </div>
        )}

        <div className="inspect-rotation-display">
          <span>X: {rotStats.x}°</span>
          <span>Y: {rotStats.y}°</span>
          <span>Zoom: {rotStats.zoom}%</span>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAIN PRODUCT CARD COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function ProductCard({ knife, index = 0 }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [isHovered, setIsHovered] = useState(false);
  const [inspectOpen, setInspectOpen] = useState(false);
  const [cardRotation, setCardRotation] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [flipPhase, setFlipPhase] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef(null);
  const sparkleIdRef = useRef(0);

  // ── Intersection Observer for scroll reveal ───────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  // ── 3D tilt on mouse move ─────────────────────────────────
  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setCardRotation({
      x: (y - 0.5) * -20,
      y: (x - 0.5) * 20,
    });
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setCardRotation({ x: 0, y: 0 });
  }, []);

  // ── Add sparkle effect on hover ───────────────────────────
  const addSparkle = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const id = sparkleIdRef.current++;
    setSparkles((prev) => [...prev.slice(-5), { id, x, y }]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 800);
  }, []);

  // ── Preview butterfly flip on card ────────────────────────
  const triggerCardFlip = useCallback(() => {
    if (isFlipping || knife.type !== 'butterfly') return;
    setIsFlipping(true);
    let phase = 0;
    const interval = setInterval(() => {
      phase++;
      setFlipPhase(phase);
      if (phase >= 5) {
        clearInterval(interval);
        setTimeout(() => {
          setFlipPhase(0);
          setIsFlipping(false);
        }, 500);
      }
    }, 300);
  }, [isFlipping, knife.type]);

  // ── Get knife preview SVG ─────────────────────────────────
  const renderCardKnife = () => {
    const knifeColor = knife.bladeColor || '#c0c0c0';
    const accent = knife.accentColor || '#ff2d2d';

    switch (knife.type) {
      case 'butterfly':
        return <ButterflyKnifeSVG flipPhase={flipPhase} rotation={{ x: 0, y: 0 }} color={knifeColor} accentColor={accent} />;
      case 'karambit':
        return <KarambitSVG rotation={{ x: 0, y: 0 }} spinAngle={0} color={knifeColor} accentColor={accent} />;
      case 'm9-bayonet':
        return <M9BayonetSVG rotation={{ x: 0, y: 0 }} color={knifeColor} accentColor={accent} />;
      case 'skeleton':
        return <SkeletonKnifeSVG rotation={{ x: 0, y: 0 }} color={knifeColor} accentColor={accent} />;
      default:
        return <ButterflyKnifeSVG flipPhase={0} rotation={{ x: 0, y: 0 }} color={knifeColor} accentColor={accent} />;
    }
  };

  // ── Type icon ─────────────────────────────────────────────
  const getTypeIcon = () => {
    switch (knife.type) {
      case 'butterfly': return '🦋';
      case 'karambit': return '⚔️';
      case 'm9-bayonet': return '🗡️';
      case 'skeleton': return '💀';
      default: return '🔪';
    }
  };

  // ── Rarity color ──────────────────────────────────────────
  const getRarityColor = () => {
    switch (knife.rarity) {
      case 'common': return '#b0b0b0';
      case 'uncommon': return '#5b9bd5';
      case 'rare': return '#8b5cf6';
      case 'epic': return '#d946ef';
      case 'legendary': return '#f59e0b';
      case 'contraband': return '#ff2d2d';
      default: return '#b0b0b0';
    }
  };

  const rarityColor = getRarityColor();
  const isFav = isFavorite(knife.id);

  return (
    <>
      <div
        ref={cardRef}
        className={`product-card ${isVisible ? 'product-card-visible' : ''} product-card-${knife.type}`}
        style={{
          '--card-index': index,
          '--rarity-color': rarityColor,
          '--knife-gradient': knife.gradient || 'linear-gradient(135deg, #1a1a2e, #16213e)',
          transform: isHovered
            ? `perspective(1000px) rotateX(${cardRotation.x}deg) rotateY(${cardRotation.y}deg) translateZ(20px)`
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={(e) => { handleMouseMove(e); addSparkle(e); }}
        onMouseLeave={handleMouseLeave}
      >
        {/* Rarity border glow */}
        <div className="card-rarity-glow" style={{ borderColor: rarityColor }} />

        {/* Sparkle effects */}
        {sparkles.map((s) => (
          <div
            key={s.id}
            className="card-sparkle"
            style={{ left: s.x, top: s.y }}
          />
        ))}

        {/* Mouse follow light */}
        {isHovered && (
          <div
            className="card-mouse-light"
            style={{
              background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,45,45,0.15), transparent 60%)`,
            }}
          />
        )}

        {/* ── Card Header ──────────────────────────────── */}
        <div className="card-header">
          <span className="card-type-badge" style={{ background: `${rarityColor}20`, color: rarityColor }}>
            {getTypeIcon()} {knife.typeLabel}
          </span>
          <div className="card-header-actions">
            {knife.type === 'butterfly' && (
              <button
                className={`card-flip-btn ${isFlipping ? 'flipping' : ''}`}
                onClick={(e) => { e.stopPropagation(); triggerCardFlip(); }}
                title="Butterfly flip"
              >
                🦋
              </button>
            )}
            <button
              className={`card-fav-btn ${isFav ? 'is-favorite' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite({
                  id: knife.id,
                  name: knife.name,
                  type: knife.typeLabel,
                  price: knife.price,
                  gradient: knife.gradient,
                });
              }}
              title={isFav ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo\'shish'}
            >
              <HeartIcon filled={isFav} />
            </button>
          </div>
        </div>

        {/* ── Knife Image Area ─────────────────────────── */}
        <div className="card-knife-area" style={{ background: knife.gradient }}>
          <div className={`card-knife-wrapper ${isHovered ? 'card-knife-hover' : ''}`}>
            {knife.image && !imgError ? (
              <img
                src={knife.image}
                alt={knife.name}
                className="card-knife-photo"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              renderCardKnife()
            )}
          </div>

          {/* Animated glow behind knife */}
          <div className="card-knife-glow" style={{ background: `radial-gradient(ellipse, ${rarityColor}30, transparent 70%)` }} />

          {/* Rarity indicator */}
          <div className="card-rarity-indicator">
            <div className="rarity-dot" style={{ background: rarityColor }} />
            <span className="rarity-label" style={{ color: rarityColor }}>{knife.rarity?.toUpperCase()}</span>
          </div>

          {/* Quick inspect button */}
          <button
            className="card-inspect-btn"
            onClick={(e) => {
              e.stopPropagation();
              setInspectOpen(true);
            }}
          >
            <EyeIcon />
            <span>3D INSPECT</span>
          </button>
        </div>

        {/* ── Card Body ────────────────────────────────── */}
        <div className="card-body">
          <h3 className="card-name">{knife.name}</h3>
          <p className="card-skin">{knife.skin || 'Vanilla'}</p>

          {/* Stats */}
          <div className="card-stats">
            {knife.stats && Object.entries(knife.stats).map(([key, value]) => (
              <div className="card-stat" key={key}>
                <span className="stat-label">{key}</span>
                <div className="stat-bar-track">
                  <div
                    className="stat-bar-fill"
                    style={{
                      width: isVisible ? `${value}%` : '0%',
                      background: `linear-gradient(90deg, ${rarityColor}, ${rarityColor}80)`,
                    }}
                  />
                </div>
                <span className="stat-value">{value}</span>
              </div>
            ))}
          </div>

          {/* Wear indicator */}
          {knife.wear && (
            <div className="card-wear">
              <span className="wear-label">Holat:</span>
              <span className={`wear-value wear-${knife.wear.replace(/\s/g, '-').toLowerCase()}`}>
                {knife.wear}
              </span>
            </div>
          )}

          {/* Price & actions */}
          <div className="card-footer">
            <div className="card-price-area">
              {knife.oldPrice && (
                <span className="card-old-price">{knife.oldPrice}</span>
              )}
              <span className="card-price">{knife.price}</span>
            </div>
            <div className="card-action-buttons">
              <button
                className="card-action-btn inspect-action"
                onClick={() => setInspectOpen(true)}
              >
                <Rotate3DIcon />
              </button>
              <button className="card-action-btn cart-action">
                <CartIcon />
                <span>SOTIB OLISH</span>
              </button>
            </div>
          </div>
        </div>

        {/* Card bottom glow line */}
        <div className="card-bottom-glow" style={{ background: `linear-gradient(90deg, transparent, ${rarityColor}, transparent)` }} />
      </div>

      {/* 3D Inspect Modal */}
      {inspectOpen && (
        <InspectModal
          knife={knife}
          onClose={() => setInspectOpen(false)}
        />
      )}
    </>
  );
}

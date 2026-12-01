import { useState, useEffect, useRef } from 'react';
import { useTheme } from './Header';
import './Footer.css';

/* ═══════════════════════════════════════════════════════════════
   X KNIFES — Footer Component
   Underground luxury blade market footer · Newsletter · Live Stats
   Quick Links · Socials · Scroll-to-Top · Dark/Light Support
   ═══════════════════════════════════════════════════════════════ */

const FooterKnifeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 56L56 8" stroke="#ff2d2d" strokeWidth="2.5" strokeLinecap="round" />
    <path
      d="M56 8C56 8 48 4 40 12L12 40C4 48 8 56 8 56"
      fill="#ff2d2d"
      fillOpacity="0.18"
      stroke="#ff2d2d"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="10" cy="54" r="3" fill="#ff2d2d" />
  </svg>
);

const FOOTER_CATEGORIES = [
  { id: 'butterfly', label: 'Butterfly Knife', icon: '🦋', href: '#butterfly', count: '12+ Model' },
  { id: 'karambit', label: 'Karambit', icon: '⚔️', href: '#karambit', count: '10+ Model' },
  { id: 'm9-bayonet', label: 'M9 Bayonet', icon: '🗡️', href: '#m9-bayonet', count: '8+ Model' },
  { id: 'skeleton', label: 'Skeleton Knife', icon: '💀', href: '#skeleton', count: '6+ Model' },
];

const FOOTER_NAVIGATION = [
  { label: 'Bosh Sahifa', href: '#home' },
  { label: 'Kolleksiya', href: '#collection' },
  { label: '3D Inspect Lab', href: '#inspect' },
  { label: 'Aloqa', href: '#contact' },
];

const TRUST_BADGES = [
  { icon: '🛡️', title: '100% Original Po‘lat', desc: '440C va Damascus sertifikatlangan' },
  { icon: '🚀', title: 'Tezkor Yetkazib Berish', desc: 'O‘zbekiston bo‘ylab 24-48 soat' },
  { icon: '💎', title: '3D Oldindan Ko‘rish', desc: 'Har bir pichoqni 360° tekshiring' },
  { icon: '🔒', title: 'Xavfsiz To‘lov', desc: 'Shifrlangan va ishonchli tizim' },
];

export default function Footer() {
  const { darkMode } = useTheme();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [activeHoverStat, setActiveHoverStat] = useState(null);
  const [counters, setCounters] = useState({ blades: 0, clients: 0, rating: 0 });
  const footerRef = useRef(null);
  const hasAnimatedCounters = useRef(false);

  // ── Scroll visibility & Back-to-top button ──────────────────
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Intersection observer for footer reveal & counters ──────
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!hasAnimatedCounters.current) {
            hasAnimatedCounters.current = true;
            animateCounters();
          }
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const duration = 1800;
    const startTime = performance.now();
    const targetBlades = 36;
    const targetClients = 4850;
    const targetRating = 99;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounters({
        blades: Math.round(targetBlades * eased),
        clients: Math.round(targetClients * eased),
        rating: Math.round(targetRating * eased),
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  // ── Newsletter submit ───────────────────────────────────────
  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmailError('');

    const trimmed = email.trim();
    if (!trimmed) {
      setEmailError('Iltimos, email manzilingizni kiriting');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Email formati noto‘g‘ri');
      return;
    }

    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  // ── Smooth scroll ───────────────────────────────────────────
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer
        id="contact"
        ref={footerRef}
        className={`x-footer ${isVisible ? 'x-footer-visible' : ''} ${darkMode ? 'footer-dark' : 'footer-light'}`}
      >
        {/* Top animated laser border */}
        <div className="footer-laser-border">
          <div className="footer-laser-beam" />
        </div>

        {/* Trust badges strip */}
        <div className="footer-trust-strip">
          <div className="footer-container">
            <div className="trust-grid">
              {TRUST_BADGES.map((badge, idx) => (
                <div
                  key={badge.title}
                  className="trust-card"
                  style={{ '--trust-index': idx }}
                >
                  <div className="trust-icon">{badge.icon}</div>
                  <div className="trust-info">
                    <h4 className="trust-title">{badge.title}</h4>
                    <p className="trust-desc">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="footer-main">
          <div className="footer-container">
            <div className="footer-grid">
              {/* Column 1: Brand & Stats */}
              <div className="footer-col footer-brand-col">
                <div className="footer-brand-header">
                  <div className="footer-logo-mark">
                    <span className="footer-logo-x">X</span>
                    <FooterKnifeIcon />
                  </div>
                  <div className="footer-logo-texts">
                    <span className="footer-brand-name">KNIFES</span>
                    <span className="footer-brand-sub">UNDERGROUND BLADE MARKET</span>
                  </div>
                </div>

                <p className="footer-brand-desc">
                  Eksklyuziv Butterfly, Karambit, M9 Bayonet va Skeleton pichoqlari kolleksiyasi.
                  Har bir detal — yuqori aniqlik, balans va zamonaviy 3D nazorat bilan.
                </p>

                {/* Live animated stats */}
                <div className="footer-live-stats">
                  <div
                    className={`footer-stat-box ${activeHoverStat === 0 ? 'stat-active' : ''}`}
                    onMouseEnter={() => setActiveHoverStat(0)}
                    onMouseLeave={() => setActiveHoverStat(null)}
                  >
                    <span className="stat-num">{counters.blades}+</span>
                    <span className="stat-lbl">Modellar</span>
                  </div>
                  <div
                    className={`footer-stat-box ${activeHoverStat === 1 ? 'stat-active' : ''}`}
                    onMouseEnter={() => setActiveHoverStat(1)}
                    onMouseLeave={() => setActiveHoverStat(null)}
                  >
                    <span className="stat-num">{counters.clients.toLocaleString()}+</span>
                    <span className="stat-lbl">Mijozlar</span>
                  </div>
                  <div
                    className={`footer-stat-box ${activeHoverStat === 2 ? 'stat-active' : ''}`}
                    onMouseEnter={() => setActiveHoverStat(2)}
                    onMouseLeave={() => setActiveHoverStat(null)}
                  >
                    <span className="stat-num">{counters.rating}%</span>
                    <span className="stat-lbl">Sifat</span>
                  </div>
                </div>

                {/* Live status */}
                <div className="footer-status-pill">
                  <span className="status-pulse-dot" />
                  <span>X KNIFES Vault — 24/7 Buyurtmalar Qabul Qilinadi</span>
                </div>
              </div>

              {/* Column 2: Categories */}
              <div className="footer-col">
                <h3 className="footer-col-title">
                  <span className="title-accent-bar" />
                  KOLLEKSIYALAR
                </h3>
                <ul className="footer-links-list">
                  {FOOTER_CATEGORIES.map((cat) => (
                    <li key={cat.id} className="footer-link-item">
                      <a
                        href={cat.href}
                        className="footer-link"
                        onClick={(e) => scrollToSection(e, cat.href)}
                      >
                        <span className="footer-link-left">
                          <span className="footer-link-emoji">{cat.icon}</span>
                          <span>{cat.label}</span>
                        </span>
                        <span className="footer-link-count">{cat.count}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Navigation & Contact */}
              <div className="footer-col">
                <h3 className="footer-col-title">
                  <span className="title-accent-bar" />
                  NAVIGATSIYA
                </h3>
                <ul className="footer-links-list">
                  {FOOTER_NAVIGATION.map((nav) => (
                    <li key={nav.href} className="footer-link-item">
                      <a
                        href={nav.href}
                        className="footer-link"
                        onClick={(e) => scrollToSection(e, nav.href)}
                      >
                        <span className="footer-link-arrow">›</span>
                        <span>{nav.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="footer-contact-info">
                  <div className="contact-row">
                    <span className="contact-icon">📍</span>
                    <span>Toshkent sh., Chilonzor tumani, X-Vault 09</span>
                  </div>
                  <div className="contact-row">
                    <span className="contact-icon">📞</span>
                    <span>+998 (90) 777-00-99</span>
                  </div>
                  <div className="contact-row">
                    <span className="contact-icon">✉️</span>
                    <span>vault@xknifes.uz</span>
                  </div>
                </div>
              </div>

              {/* Column 4: Newsletter & Socials */}
              <div className="footer-col footer-newsletter-col">
                <h3 className="footer-col-title">
                  <span className="title-accent-bar" />
                  VIP KLUBGA QO‘SHILING
                </h3>
                <p className="newsletter-desc">
                  Yangi Butterfly, Karambit, M9 Bayonet va Skeleton relizlaridan birinchi bo‘lib xabardor bo‘ling.
                </p>

                <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
                  <div className={`newsletter-input-group ${emailError ? 'has-error' : ''}`}>
                    <input
                      type="email"
                      className="newsletter-input"
                      placeholder="Email manzilingiz..."
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                    />
                    <button type="submit" className="newsletter-submit-btn">
                      <span>QO‘SHILISH</span>
                      <span className="btn-slash-effect" />
                    </button>
                  </div>

                  {emailError && <span className="newsletter-error">{emailError}</span>}
                  {subscribed && (
                    <div className="newsletter-success">
                      <span>✓</span> X KNIFES VIP ro‘yxatiga muvaffaqiyatli qo‘shildingiz!
                    </div>
                  )}
                </form>

                {/* Social Links */}
                <div className="footer-socials">
                  <a href="#contact" className="social-btn" aria-label="Telegram" title="Telegram">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.12.098.153.228.168.332.016.104.035.323.02.498z"/>
                    </svg>
                  </a>
                  <a href="#contact" className="social-btn" aria-label="Instagram" title="Instagram">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  </a>
                  <a href="#contact" className="social-btn" aria-label="YouTube" title="YouTube">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <div className="footer-container">
            <div className="footer-bottom-inner">
              <p className="footer-copyright">
                © {new Date().getFullYear()} <span className="brand-highlight">X KNIFES</span>. Barcha huquqlar himoyalangan.
              </p>

              <div className="footer-payments">
                <span className="payment-chip">UZCARD</span>
                <span className="payment-chip">HUMO</span>
                <span className="payment-chip">VISA</span>
                <span className="payment-chip">MASTERCARD</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top Button */}
      <button
        className={`scroll-top-btn ${showTopBtn ? 'scroll-top-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Yuqoriga qaytish"
        title="Yuqoriga"
      >
        <span className="scroll-top-arrow">▲</span>
      </button>
    </>
  );
}

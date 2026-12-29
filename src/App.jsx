import React from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// PERSONALIZE your engagement below.
// To receive RSVP notification emails, replace PASTE_YOUR_FORMSPREE_ID in RSVP_FORM_ID
// with the form ID from https://formspree.io (example: 'xyzwabcd').
// IMPORTANT: Until a real form ID is configured, no email will be sent.
const RSVP_FORM_ID = 'myewkeqo';
const RSVP_READY = /^[a-z0-9]{6,20}$/i.test(RSVP_FORM_ID);
const RSVP_ENDPOINT = `https://formspree.io/f/${RSVP_FORM_ID}`;

// Personalize the ENGAGEMENT object below. All interaction is implemented in React.
const ENGAGEMENT = {
  nameOne: 'Aliya',
  nameTwo: 'Kaif',
  dateLong: '16 January 2027',
  dateShort: '16 · 01 · 2027',
  day: 'Saturday',
  time: '1:00 PM onwards',
  venue: 'Gem Palace, Bangalore',
  city: 'Bengaluru, Karnataka',
  address: '1st, 2nd cross Rd, opp. shobhacityLayout, Sri Balaji Krupa Layout, RK Hegde Nagar, Bengaluru, Karnataka 560064',
  countdownTo: '2027-01-16T13:00:00+05:30', // 16 Jan 2027, 1:00 PM IST
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gem%20Palace%2C%20Bangalore',
};

const PAGES = [
  { id: 'envelope', label: 'Open', duration: 8000 },
  { id: 'couple', label: 'Our story', duration: 7800 },
  { id: 'ceremony', label: 'The engagement', duration: 6000 },
  { id: 'venue', label: 'Venue', duration: 9000 },
  { id: 'rsvp', label: 'RSVP', duration: 10000 },
  { id: 'thanks', label: 'Thank you', duration: 11000 },
];

function Icon({ name, size = 20 }) {
  const attrs = { width: size, height: size, viewBox: '0 0 24 24', stroke: 'currentColor', fill: 'none', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' };
  switch (name) {
    case 'arrow': return <svg {...attrs}><path d="M12 4v16m0 0 6-6m-6 6-6-6" /></svg>;
    case 'up': return <svg {...attrs}><path d="m6 15 6-6 6 6" /></svg>;
    case 'down': return <svg {...attrs}><path d="m6 9 6 6 6-6" /></svg>;
    case 'play': return <svg {...attrs}><path d="m9 5 11 7-11 7V5Z" fill="currentColor" stroke="none" /></svg>;
    case 'pause': return <svg {...attrs}><path d="M8 5v14m8-14v14" strokeWidth="3" /></svg>;
    case 'calendar': return <svg {...attrs}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/></svg>;
    case 'clock': return <svg {...attrs}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'pin': return <svg {...attrs}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
    case 'check': return <svg {...attrs}><path d="m5 12 5 5L20 7"/></svg>;
    case 'cross': return <svg {...attrs}><path d="M6 6 18 18M18 6 6 18"/></svg>;
    case 'map': return <svg {...attrs}><path d="m3 5 6-2 6 3 6-3v16l-6 2-6-3-6 3zM9 3v15m6-12v15"/></svg>;
    case 'share': return <svg {...attrs}><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>;
    case 'replay': return <svg {...attrs}><path d="M3 12a9 9 0 1 0 3-7M3 4v6h6"/></svg>;
    default: return null;
  }
}

function Ornament({ short = false }) {
  return <div className={`ornament ${short ? 'ornament-short' : ''}`} aria-hidden="true"><span /><i>✦</i><span /></div>;
}

function Heading({ children }) {
  return <p className="arabic" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ{children}</p>;
}

function Botanical({ side }) {
  return <div className={`botanical botanical-${side}`} aria-hidden="true" />;
}

function HeartDivider() {
  return <div className="heart-divider" aria-hidden="true"><i /><span>♥</span><i /></div>;
}

function RingSeparator({ label = 'Aliya and Kaif' }) {
  return (
    <svg className="ring-separator" viewBox="0 0 48 48" role="img" aria-label={label}>
      <defs>
        <linearGradient id="ringSeparatorGold" x1="8" y1="5" x2="40" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff1ad"/>
          <stop offset=".22" stopColor="#d7ad58"/>
          <stop offset=".48" stopColor="#fff3b2"/>
          <stop offset=".72" stopColor="#9a6828"/>
          <stop offset="1" stopColor="#dfbc67"/>
        </linearGradient>
        <radialGradient id="ringSeparatorDiamond">
          <stop offset="0" stopColor="#fff"/>
          <stop offset=".55" stopColor="#dff5ff"/>
          <stop offset="1" stopColor="#a8cad8"/>
        </radialGradient>
      </defs>
      <ellipse cx="24" cy="30" rx="16" ry="10" fill="none" stroke="#74501f" strokeWidth="6" opacity=".75"/>
      <ellipse cx="24" cy="28" rx="16" ry="10" fill="none" stroke="url(#ringSeparatorGold)" strokeWidth="5"/>
      <path d="M15 24L19 16M33 24L29 16" fill="none" stroke="url(#ringSeparatorGold)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M18 16L24 9L30 16L27 21H21Z" fill="url(#ringSeparatorDiamond)" stroke="#fff3be" strokeWidth="1"/>
      <path d="M18 16H30M24 9V21M18 16L21 21M30 16L27 21" fill="none" stroke="#9fc4d3" strokeWidth=".55"/>
      <circle cx="24" cy="12" r="1" fill="#fff" className="ring-separator-spark"/>
    </svg>
  );
}

function MapDrawing() {
  return (
    <div className="map-art" aria-hidden="true">
      <svg viewBox="0 0 480 250" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="#fff9f7" strokeWidth="13" opacity=".82">
          <path d="M-20 66 150 112 286 12 502 88M-15 206 158 146 330 264 505 190M99-15 170 264M300-20 344 265M-20 18 513 225"/>
        </g>
        <g fill="none" stroke="#c77b88" strokeWidth="1.4" strokeDasharray="4 9" opacity=".65">
          <path d="M-20 66 150 112 286 12 502 88M-15 206 158 146 330 264 505 190M99-15 170 264M300-20 344 265"/>
        </g>
        <g fill="#9e5361" opacity=".65"><circle cx="75" cy="38" r="4"/><circle cx="360" cy="72" r="4"/><circle cx="407" cy="224" r="5"/><circle cx="62" cy="193" r="4"/></g>
      </svg>
      <div className="map-pin"><Icon name="pin" size={48} /></div>
    </div>
  );
}

function getSavedRsvp() {
  try {
    const saved = JSON.parse(localStorage.getItem('engagement-rsvp-confirmed-v2') || 'null');
    return saved && saved.sent ? saved : null;
  } catch { return null; }
}



const CD_C = 2 * Math.PI * 45;

function CdUnit({ value, max, label, smooth }) {
  const prev = React.useRef(value);
  const wrapped = value > prev.current; // counting down, so an increase means the ring just wrapped
  React.useEffect(() => { prev.current = value; });
  const frac = Math.min(1, Math.max(0, value / max));
  return (
    <div className="cd-unit">
      <div className="cd-dial">
        <svg className="cd-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="cd-track" cx="50" cy="50" r="45" />
          <circle className={`cd-fill${smooth ? ' cd-fill-linear' : ''}${wrapped ? ' cd-fill-reset' : ''}`} cx="50" cy="50" r="45" strokeDasharray={CD_C} strokeDashoffset={CD_C * (1 - frac)} />
        </svg>
        <span className="cd-num"><span key={value} className="cd-digit">{String(value).padStart(2, '0')}</span></span>
      </div>
      <span className="cd-label">{label}</span>
    </div>
  );
}

const Countdown = React.memo(function Countdown({ target }) {
  const targetMs = React.useMemo(() => new Date(target).getTime(), [target]);
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    let timer;
    const tick = () => { setNow(Date.now()); timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 8); };
    timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
    return () => clearTimeout(timer);
  }, []);
  if (Number.isNaN(targetMs)) return null;
  const diff = targetMs - now;
  if (diff <= 0) {
    return (
      <div className="countdown">
        <p className="cd-title">THE CELEBRATION</p>
        <p className="cd-done">{-diff < 36e5 * 24 ? 'Today is the day ✦' : 'Thank you for celebrating with us ✦'}</p>
      </div>
    );
  }
  const total = Math.floor(diff / 1000);
  const d = Math.floor(total / 86400), h = Math.floor((total % 86400) / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
  return (
    <div className="countdown" role="timer" aria-label={`${d} days, ${h} hours and ${m} minutes until the celebration`}>
      <p className="cd-title">COUNTING DOWN TO OUR CELEBRATION</p>
      <div className="cd-grid">
        <CdUnit value={d} max={365} label="DAYS" />
        <CdUnit value={h} max={24} label="HOURS" />
        <CdUnit value={m} max={60} label="MINUTES" />
        <CdUnit value={s} max={60} label="SECONDS" smooth />
      </div>
    </div>
  );
});

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const setInert = (el, on) => { if (!el) return; if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); };
const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LAST = PAGES.length - 1;
const RSVP_PAGE = 4;

/*
  How scrolling works now
  -----------------------
  The invitation sections live in ONE native scroll container (.scroller). Wheel, trackpad, touch
  swipe, momentum and keyboard scrolling are all handled by the browser, so nothing can get stuck,
  including on the RSVP form. Nothing here ever calls preventDefault on a scroll gesture.
  Auto-scroll is only a gentle helper: it glides to the next section after a pause and is cancelled
  the instant the person wheels, touches, presses a key or clicks. It never runs on the RSVP page.
*/
class App extends React.Component {
  constructor(props) {
    super(props);
    const savedRsvp = getSavedRsvp();
    this.state = {
      page: 0, opened: false, opening: false, auto: true, atEnd: false, seen: {},
      guestName: savedRsvp?.name || '',
      response: savedRsvp?.attendance || '',
      guestCount: savedRsvp?.guests || '1',
      message: '',
      sending: false,
      rsvpSent: Boolean(savedRsvp),
      rsvpError: '',
      notice: '',
      glitterRain: false,
    };
    this.opened = false; this.opening = false; this.currentPage = 0; this.seen = {}; this.hovering = false;
    this.touching = false; this.touchY = 0; this.kb = 0;
    this.lastInput = 0; this.lastUserScroll = 0; this.progUntil = 0;
    this.anim = null; this.animFrame = 0; this.autoFrame = 0; this.autoElapsed = 0; this.scrollFrame = 0;
    this.openTimer = null; this.noticeTimer = null; this.settleTimer = null; this.glitterTimer = null;
    this.resizeTimer = null; this.resetTimer = null; this.focusTimer = null;
    this.websiteRef = React.createRef();
    this.scrollerRef = React.createRef();
    this.envRef = React.createRef();
    this.progressRef = React.createRef();
    this.sectionRefs = PAGES.slice(1).map(() => React.createRef());
    this.innerRefs = PAGES.slice(1).map(() => React.createRef());
    ['openEnvelope', 'forward', 'back', 'restart', 'share', 'goTo', 'onScroll', 'onWheel', 'onKey',
      'onTouchStart', 'onTouchMove', 'onTouchEnd', 'onPointer', 'onFocusIn', 'onViewport', 'onResize',
      'submitRsvp'].forEach((n) => { this[n] = this[n].bind(this); });
  }

  componentDidMount() {
    const el = this.scrollerRef.current;
    setInert(el, true);
    const coarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    if (el && !coarsePointer && !reducedMotion()) {
      this.lenis = new Lenis({
        wrapper: el,
        content: el,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.1,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.05,
        autoRaf: true,
        prevent: (node) => !!node.closest?.('.rsvp-form'),
      });
      this.lenis.on('scroll', this.onScroll);
    }
    if (el) el.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('wheel', this.onWheel, { passive: true });
    window.addEventListener('touchstart', this.onTouchStart, { passive: true });
    window.addEventListener('touchmove', this.onTouchMove, { passive: true });
    window.addEventListener('touchend', this.onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', this.onTouchEnd, { passive: true });
    window.addEventListener('mousedown', this.onPointer, { passive: true });
    window.addEventListener('keydown', this.onKey);
    window.addEventListener('resize', this.onResize);
    document.addEventListener('focusin', this.onFocusIn);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', this.onViewport);
  }
  componentDidUpdate(prevProps, prevState) {
    const { opened, opening, auto, page } = this.state;
    if (prevState.opened !== opened) {
      setInert(this.scrollerRef.current, !opened);
      setInert(this.envRef.current, opened);
    }
    if (prevState.page !== page || prevState.auto !== auto || prevState.opened !== opened || prevState.opening !== opening) this.startAuto();
  }
  componentWillUnmount() {
    const el = this.scrollerRef.current;
    if (el) el.removeEventListener('scroll', this.onScroll);
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('touchstart', this.onTouchStart);
    window.removeEventListener('touchmove', this.onTouchMove);
    window.removeEventListener('touchend', this.onTouchEnd);
    window.removeEventListener('touchcancel', this.onTouchEnd);
    window.removeEventListener('mousedown', this.onPointer);
    window.removeEventListener('keydown', this.onKey);
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('focusin', this.onFocusIn);
    if (window.visualViewport) window.visualViewport.removeEventListener('resize', this.onViewport);
    [this.openTimer, this.noticeTimer, this.settleTimer, this.glitterTimer, this.resizeTimer, this.resetTimer, this.focusTimer].forEach(clearTimeout);
    cancelAnimationFrame(this.animFrame);
    cancelAnimationFrame(this.autoFrame);
    cancelAnimationFrame(this.scrollFrame);
  }

  notify(message) {
    this.setState({ notice: message });
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.setState({ notice: '' }), 3200);
  }

  openEnvelope() {
    if (this.opened || this.opening) return;
    this.opening = true;
    clearTimeout(this.resetTimer);
    clearTimeout(this.openTimer);
    this.setState({ opening: true });
    this.openTimer = setTimeout(() => {
      this.opening = false;
      this.opened = true;
      this.currentPage = 1;
      this.lastInput = performance.now();
      const el = this.scrollerRef.current;
      if (el) el.scrollTop = 0;
      this.setState({ opened: true, opening: false, page: 1, glitterRain: true }, () => {
        clearTimeout(this.glitterTimer);
        this.glitterTimer = setTimeout(() => this.setState({ glitterRain: false }), 5000);
        this.syncScroll();
      });
    }, 1950);
  }
  restart() {
    [this.openTimer, this.resetTimer, this.settleTimer].forEach(clearTimeout);
    this.cancelAnim();
    this.opened = false; this.opening = false; this.currentPage = 0;
    this.setState({ opened: false, opening: false, page: 0, glitterRain: false });
    // Reset scroll only once the cover has slid back over the page, so there is no visible jump.
    this.resetTimer = setTimeout(() => {
      if (this.opened) return;
      const el = this.scrollerRef.current;
      if (el) el.scrollTop = 0;
      this.seen = {};
      this.setState({ seen: {}, atEnd: false });
    }, 1000);
  }
  forward() { if (!this.opened) this.openEnvelope(); else this.stepScroll(1); }
  back() { if (this.opened) this.stepScroll(-1); }
  goTo(index) {
    if (!this.opened) { this.openEnvelope(); return; }
    const ref = this.sectionRefs[index - 1];
    if (ref && ref.current) this.animateTo(ref.current.offsetTop);
  }

  /* ---------- smooth programmatic scrolling (always cancelable) ---------- */
  isProgrammatic() { return !!this.anim || performance.now() < this.progUntil; }
  markInput() {
    this.lastInput = performance.now();
    this.autoElapsed = 0;
    this.cancelAnim();
  }
  cancelAnim() {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    this.animFrame = 0;
    if (this.anim) { this.anim = null; this.progUntil = performance.now() + 150; }
    const el = this.scrollerRef.current;
    if (el) el.removeAttribute('data-auto');
  }
  animateTo(target, opts = {}) {
    const el = this.scrollerRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    const to = clamp(target, 0, max);
    if (Math.abs(to - el.scrollTop) < 1.5) return;
    const coarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    if (reducedMotion() || coarsePointer) {
      el.scrollTo({ top: to, behavior: coarsePointer ? 'smooth' : 'auto' });
      return;
    }
    if (this.lenis) {
      this.lenis.scrollTo(to, {
        duration: (opts.duration || 850) / 1000,
        easing: opts.out ? easeOut : easeInOut,
        lock: true,
      });
    } else {
      el.scrollTo({ top: to, behavior: 'smooth' });
    }
  }
  stepScroll(dir) {
    const el = this.scrollerRef.current;
    if (!el) return;
    const vh = el.clientHeight, st = el.scrollTop, max = el.scrollHeight - vh;
    const secs = this.sectionRefs.map((r) => r.current).filter(Boolean);
    const tops = secs.map((s) => s.offsetTop);
    const bottoms = secs.map((s) => s.offsetTop + s.offsetHeight);
    let idx = 0;
    tops.forEach((t, i) => { if (t <= st + 4) idx = i; });
    let target;
    if (dir > 0) {
      if (bottoms[idx] - (st + vh) > 8) target = Math.min(st + vh * 0.85, bottoms[idx] - vh); // tall section: scroll within it
      else target = tops[idx + 1] !== undefined ? tops[idx + 1] : max;
    } else if (st - tops[idx] > 8) target = Math.max(tops[idx], st - vh * 0.85);
    else target = tops[idx - 1] !== undefined ? tops[idx - 1] : 0;
    this.animateTo(target);
  }

  /* ---------- reading the scroll position ---------- */
  onScroll() {
    if (!this.isProgrammatic()) {
      this.lastUserScroll = performance.now();
      this.autoElapsed = 0;
    }
    if (!this.scrollFrame) {
      this.scrollFrame = requestAnimationFrame(() => { this.scrollFrame = 0; this.syncScroll(); });
    }
  }
  syncScroll() {
    const el = this.scrollerRef.current;
    if (!el || !this.opened) return;
    const vh = el.clientHeight || 1;
    const st = el.scrollTop;
    const coarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    let current = -1;
    let seen = null;
    this.sectionRefs.forEach((ref, i) => {
      const sec = ref.current, inner = this.innerRefs[i].current;
      if (!sec || !inner) return;
      const top = sec.offsetTop - st;
      const bottom = top + sec.offsetHeight;
      let p = 0;
      if (top > 0) p = top / vh; else if (bottom < vh) p = (bottom - vh) / vh;
      p = clamp(p, -1, 1);
      if (!coarsePointer) {
        const a = Math.abs(p);
        if (a < 0.0005) { inner.style.opacity = ''; inner.style.transform = ''; }
        else {
          inner.style.opacity = (1 - Math.min(1, a * 1.35)).toFixed(3);
          inner.style.transform = `translate3d(0, ${(-p * 36).toFixed(1)}px, 0) scale(${(1 - a * 0.035).toFixed(4)})`;
        }
      }
      if (top < vh * 0.92 && bottom > vh * 0.08 && !this.seen[i + 1]) seen = { ...(seen || this.seen), [i + 1]: true };
      if (top <= vh * 0.5 && bottom > vh * 0.5) current = i + 1;
    });
    const atEnd = st >= el.scrollHeight - vh - 2;
    const update = {};
    if (seen) { this.seen = seen; update.seen = seen; }
    if (current > 0 && current !== this.currentPage) { this.currentPage = current; update.page = current; }
    if (atEnd !== this.state.atEnd) update.atEnd = atEnd;
    if (Object.keys(update).length) this.setState(update);
  }
  formFocused() {
    const a = document.activeElement;
    return !!(a && a.closest && a.closest('input, textarea, select'));
  }
  scheduleSettle() {
    clearTimeout(this.settleTimer);
    this.settleTimer = setTimeout(() => this.settle(false), 240);
  }
  // If the person stops between two sections, glide to the nearest edge. Never while touching,
  // typing in the form, or while the keyboard is open.
  settle(force) {
    const el = this.scrollerRef.current;
    if (!el || !this.opened || this.touching || this.isProgrammatic() || this.formFocused() || this.kb > 0) return;
    if (!force && performance.now() - Math.max(this.lastUserScroll, this.lastInput) < 200) { this.scheduleSettle(); return; }
    const vh = el.clientHeight, st = el.scrollTop, max = Math.max(0, el.scrollHeight - vh);
    const secs = this.sectionRefs.map((r) => r.current).filter(Boolean);
    const tops = secs.map((s) => s.offsetTop);
    if (!tops.slice(1).some((t) => t > st + 1 && t < st + vh - 1)) return; // no section edge on screen
    let best = st, bd = Infinity;
    secs.forEach((s) => {
      [s.offsetTop, s.offsetTop + s.offsetHeight - vh].forEach((c) => {
        const v = clamp(Math.max(s.offsetTop, c), 0, max);
        const d = Math.abs(v - st);
        if (d < bd) { bd = d; best = v; }
      });
    });
    if (bd > 2) this.animateTo(best, { out: true, duration: clamp(380 + bd * 0.6, 420, 850) });
  }

  /* ---------- input: always hand control back to the person ---------- */
  onWheel(e) {
    this.markInput();
    if (!this.opened && !this.opening && e.deltaY > 20) this.openEnvelope();
  }
  onPointer() { this.markInput(); }
  onTouchStart(e) {
    this.touching = true;
    this.touchY = e.touches && e.touches[0] ? e.touches[0].clientY : 0;
    this.markInput();
  }
  onTouchMove(e) {
    this.lastInput = performance.now();
    this.autoElapsed = 0;
    if (!this.opened && !this.opening && e.touches && e.touches[0] && this.touchY - e.touches[0].clientY > 36) this.openEnvelope();
  }
  onTouchEnd() {
    this.touching = false;
    this.lastInput = performance.now();
  }
  onKey(e) {
    this.markInput();
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]')) return;
    const k = e.key;
    const down = ['ArrowDown', 'PageDown', ' '].includes(k);
    const up = ['ArrowUp', 'PageUp'].includes(k);
    if (!down && !up && k !== 'Home' && k !== 'End') return;
    if (k === ' ' && t && t.closest && t.closest('button, a')) return;
    e.preventDefault();
    if (!this.opened) { if (down) this.openEnvelope(); return; }
    if (down) this.stepScroll(1);
    else if (up) this.stepScroll(-1);
    else if (k === 'Home') this.restart();
    else this.goTo(LAST);
  }
  onResize() {
    this.onViewport();
    this.syncScroll();
  }
  onViewport() {
    const vv = window.visualViewport;
    if (!vv) return;
    const inset = Math.round(window.innerHeight - vv.height - vv.offsetTop);
    this.kb = inset > 80 ? inset : 0;
    const w = this.websiteRef.current;
    if (w) w.style.setProperty('--kb', `${this.kb}px`);
  }
  // When a form field is focused, keep it visible above the on-screen keyboard.
  onFocusIn(e) {
    const t = e.target;
    this.autoElapsed = 0;
    if (!t || !t.closest || !t.closest('.rsvp-form')) return;
    clearTimeout(this.focusTimer);
    this.focusTimer = setTimeout(() => {
      const el = this.scrollerRef.current;
      if (!el || !t.isConnected) return;
      const vv = window.visualViewport;
      const bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
      const r = t.getBoundingClientRect();
      if (r.top >= 96 && r.bottom <= bottom - 20) return;
      this.animateTo(el.scrollTop + (r.top + r.height / 2 - (96 + bottom) / 2), { duration: 480, out: true });
    }, 320);
  }

  /* ---------- auto scroll (pauses for any interaction, never on the RSVP page) ---------- */
  stopAuto() { cancelAnimationFrame(this.autoFrame); this.autoFrame = 0; }
  setProgress(frac) {
    const bar = this.progressRef.current;
    if (bar) bar.style.transform = `scaleX(${clamp(frac, 0, 1)})`;
  }
  autoBusy(now) {
    return this.touching || this.hovering || this.isProgrammatic() || this.formFocused() ||
      now - this.lastInput < 1000 || now - this.lastUserScroll < 800;
  }
  startAuto() {
    this.stopAuto();
    const { auto, opened, opening, page } = this.state;
    this.autoElapsed = 0;
    this.setProgress(0);
    if (!auto || !opened || opening || page < 1 || page === RSVP_PAGE || page >= LAST) return;
    const duration = PAGES[page].duration;
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(now - last, 80);
      last = now;
      if (!document.hidden && !this.autoBusy(now)) this.autoElapsed += dt;
      this.setProgress(this.autoElapsed / duration);
      if (this.autoElapsed >= duration) { this.autoElapsed = 0; this.goTo(this.state.page + 1); }
      this.autoFrame = requestAnimationFrame(step);
    };
    this.autoFrame = requestAnimationFrame(step);
  }

  selectResponse(choice) {
    this.setState({ response: choice, rsvpSent: false, rsvpError: '' });
  }

  async submitRsvp(event) {
    event.preventDefault();
    if (this.state.sending) return;
    const name = this.state.guestName.trim();
    const attendance = this.state.response;
    if (name.length < 2 || !['yes', 'no'].includes(attendance)) {
      this.setState({ rsvpError: 'Enter your name and choose Yes or No.' });
      return;
    }
    if (!RSVP_READY) {
      this.setState({ rsvpError: 'Email delivery is not connected yet. The invitation owner must add the Formspree form ID in App.jsx.' });
      return;
    }
    this.setState({ sending: true, rsvpError: '' });
    try {
      const count = attendance === 'yes' ? Math.min(5, Math.max(1, Number(this.state.guestCount) || 1)) : 0;
      const payload = {
        name,
        attendance: attendance === 'yes' ? 'YES — attending' : 'NO — cannot attend',
        guests: count,
        note: this.state.message.trim() || '(none)',
        engagement: `${ENGAGEMENT.nameOne} & ${ENGAGEMENT.nameTwo}`,
        venue: ENGAGEMENT.venue,
        submitted_at: new Date().toISOString(),
        _subject: `New engagement RSVP from ${name}: ${attendance === 'yes' ? 'Attending' : 'Not attending'}`,
      };
      const result = await fetch(RSVP_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
      });
      let data = {};
      try { data = await result.json(); } catch (_) { /* server sometimes returns no JSON */ }
      if (!result.ok || data.ok === false) {
        const detail = Array.isArray(data.errors) ? data.errors.map(x => x.message).join(' ') : '';
        throw new Error(detail || 'The response could not be sent. Please retry.');
      }
      try {
        localStorage.setItem('engagement-rsvp-confirmed-v2', JSON.stringify({ name, attendance, guests: String(count), sent: true }));
      } catch (_) { /* storage not essential */ }
      this.setState({ sending: false, rsvpSent: true, rsvpError: '' });
      this.notify('RSVP submitted successfully! Thank you.');
    } catch (error) {
      this.setState({ sending: false, rsvpError: error?.message || 'Network error. Please check internet and try again.' });
    }
  }
  async share() {
    try {
      if (navigator.share) {
        await navigator.share({title:`${ENGAGEMENT.nameOne} & ${ENGAGEMENT.nameTwo} — Engagement Invitation`, text:'You are invited to our engagement!', url:location.href});
      } else if (navigator.clipboard && location.protocol !== 'file:') {
        await navigator.clipboard.writeText(location.href);
        this.notify('Invitation link copied.');
      } else {
        this.notify('Once hosted online, you can share the invitation link.');
      }
    } catch (e) { if (e.name !== 'AbortError') this.notify('Share the link from your browser.'); }
  }

  render() {
    const { page, opened, opening, auto, response, notice, atEnd, seen, glitterRain,
      guestName, guestCount, message, sending, rsvpSent, rsvpError } = this.state;
    const { openEnvelope, forward, back, restart, share } = this;
    const selectResponse = (value) => this.selectResponse(value);
    const showProgress = opened && auto && page !== RSVP_PAGE && page < LAST;
    return (
    <div className="website" ref={this.websiteRef}>
      {glitterRain && <div className="glitter-rain" aria-hidden="true">
        {Array.from({ length: 64 }, (_, i) => <i key={i} style={{ '--i': i, '--x': `${(i * 47 + 7) % 100}%`, '--delay': `${(i % 10) * 0.045}s`, '--drift': `${((i % 7) - 3) * 16}px` }} />)}
      </div>}
      <div className="grain" aria-hidden="true" />
      <header className="site-bar">
        <button className="brand" type="button" onClick={restart} aria-label="Go back to start"><span>A &amp; K</span><small>THE ENGAGEMENT</small></button>
        <span className="site-bar-center">A CELEBRATION OF LOVE <b>✦</b> {ENGAGEMENT.dateShort}</span>
        <button className="share-button" onClick={share} type="button"><Icon name="share" size={16} /><span>Share invitation</span></button>
      </header>

      <main ref={this.scrollerRef} className={`scroller${opened ? '' : ' scroller-locked'}`} aria-label="Interactive engagement invitation">
        {PAGES.slice(1).map((item, i) => {
          const index = i + 1;
          return (
            <section
              key={item.id}
              ref={this.sectionRefs[i]}
              className={`scene scene-${item.id}${page === index ? ' scene-active' : ''}${seen[index] ? ' scene-seen' : ''}`}
              aria-label={item.label}
            >
              <Botanical side="left" />
              <Botanical side="right" />
              <div className="scene-inner" ref={this.innerRefs[i]}>
              {index === 1 && <div className="names-composition content-appear">
                <p className="super-title">THE ENGAGEMENT CELEBRATION OF</p>
                <div className="name-paper">
                  <span className="paper-corner tl"/><span className="paper-corner tr"/><span className="paper-corner bl"/><span className="paper-corner br"/>
                  <Heading /><Ornament short />
                  <p className="small-overline">TOGETHER WITH THEIR FAMILIES</p>
                  <h1><span>{ENGAGEMENT.nameOne}</span><small>&amp;</small><span>{ENGAGEMENT.nameTwo}</span></h1>
                  <HeartDivider />
                  <p className="names-message">joyfully invite you to celebrate their engagement</p>
                  <p className="names-date">{ENGAGEMENT.dateShort}</p>
                  <p className="names-caption">The beginning of our forever!</p>
                  <p className="premium-note">A celebration of love, family and beautiful new beginnings.</p>
                </div>
              </div>}

              {index === 2 && <div className="ceremony-composition content-appear">
                <div className="ceremony-arch">
                  <div className="arch-inside">
                    <Heading /><p className="small-overline">TOGETHER WITH OUR FAMILIES</p>
                    <h2>You're invited<br /><em>to our engagement</em></h2>
                    <HeartDivider />
                    <p className="premium-section-copy">An evening of duas, joy and the promise of a beautiful new chapter.</p>
                    <div className="event-items">
                      <div className="event-item"><Icon name="calendar" size={25}/><p><strong>{ENGAGEMENT.dateLong}</strong><span>{ENGAGEMENT.day}</span></p></div>
                      <div className="event-item"><Icon name="clock" size={25}/><p><strong>{ENGAGEMENT.time}</strong><span>Join us to celebrate this special milestone</span></p></div>
                      <div className="event-item"><Icon name="pin" size={25}/><p><strong>{ENGAGEMENT.venue}</strong><span>{ENGAGEMENT.city}</span></p></div>
                    </div>
                  </div>
                </div>
              </div>}

              {index === 4 && <div className="rsvp-composition content-appear">
                <div className="rsvp-panel">
                  <Heading /><Ornament short />
                  <p className="small-overline">YOUR PRESENCE IS A GIFT</p>
                  <h2>Kindly<br /><em>Respond</em></h2>
                  <HeartDivider />
                  <p className="rsvp-lede">We would love to celebrate the start of our new chapter with you.</p>
                  {/* <p className="rsvp-page-message">It would mean so much to us to celebrate this joyous milestone with you.</p> */}
                  <form className="rsvp-form" onSubmit={this.submitRsvp} onMouseEnter={() => { this.hovering = true; }} onMouseLeave={() => { this.hovering = false; }}>
                    <label className="rsvp-field-label" htmlFor="rsvp-name">YOUR NAME</label>
                    <input id="rsvp-name" className="rsvp-name" type="text" autoComplete="name" maxLength={90} value={guestName} placeholder="Your full name" required minLength={2} disabled={sending} onChange={e => this.setState({guestName:e.target.value, rsvpSent:false, rsvpError:''})} />
                    <div className="rsvp-buttons" role="group" aria-label="Will you attend the engagement?">
                      <button type="button" disabled={sending} className={`rsvp-choice ${response === 'yes' ? 'chosen' : ''}`} aria-pressed={response === 'yes'} onClick={() => selectResponse('yes')}><span>Yes, I'll be there</span><span className="choice-icon"><Icon name="check" size={20}/></span></button>
                      <button type="button" disabled={sending} className={`rsvp-choice ${response === 'no' ? 'chosen' : ''}`} aria-pressed={response === 'no'} onClick={() => selectResponse('no')}><span>Sadly, can't make it</span><span className="choice-icon"><Icon name="cross" size={18}/></span></button>
                    </div>
                    {response === 'yes' && <label className="rsvp-count-row" htmlFor="rsvp-guests"><span>Number of people attending</span><select id="rsvp-guests" disabled={sending} value={guestCount} onChange={e => this.setState({guestCount:e.target.value, rsvpSent:false})}>{Array.from({length:5},(_,i)=><option key={i+1} value={String(i+1)}>{i+1}</option>)}</select></label>}
                    <label className="rsvp-field-label rsvp-note-label" htmlFor="rsvp-note">MESSAGE (OPTIONAL)</label>
                    <input id="rsvp-note" className="rsvp-name" type="text" placeholder="Blessings & wishes for the couple" maxLength={200} disabled={sending} value={message} onChange={e => this.setState({message:e.target.value, rsvpSent:false})} />
                    {rsvpError && <p className="rsvp-error" role="alert">{rsvpError}</p>}
                    {rsvpSent ? <p className="response-confirm" role="status"><Icon name="check" size={18}/> RSVP sent — thank you! <button type="button" onClick={() => this.setState({rsvpSent:false})}>Update response</button></p> : <button type="submit" className="rsvp-submit" disabled={sending || !response}>{sending ? 'SENDING YOUR RSVP…' : 'SEND RSVP'}</button>}
                    <p className="rsvp-disclosure">Your reply is shared with the engagement host.</p>
                  </form>
                </div>
              </div>}

              {index === 3 && <div className="venue-composition content-appear">
                <div className="venue-panel">
                  <Heading /><p className="small-overline">WHERE OUR JOURNEY BEGINS</p>
                  <h2>Our <em>Venue</em></h2><HeartDivider />
                  <MapDrawing />
                  <h3>{ENGAGEMENT.venue}</h3><p className="venue-address">{ENGAGEMENT.address}</p>
                  <p className="premium-section-copy">Join our families in a memorable celebration in the heart of Bengaluru.</p>
                  <a className="map-link" href={ENGAGEMENT.mapsUrl} target="_blank" rel="noopener noreferrer"><Icon name="map" size={20}/> Open in Maps</a>
                </div>
              </div>}

              {index === 5 && <div className="thanks-composition content-appear">

<div className="thanks-arch">
  <span className="crescent" aria-hidden="true">☾</span>

  <h2>Jazakumullahu<br /><em>Khair</em></h2>

  <HeartDivider />

  <p>Thank you for your love and duas.</p>

  <p>We look forward to celebrating with you.</p>

  <Countdown target={ENGAGEMENT.countdownTo} />

  <p className="rsvp-teaser">
    Thank you for being part of our beautiful beginning.
  </p>

  <p>May Allah bless you always.</p>

  <span className="with-love">With love,</span>

  <strong>{ENGAGEMENT.nameOne} & {ENGAGEMENT.nameTwo}</strong>

  <button type="button" className="replay-btn" onClick={restart}>
    <Icon name="replay" size={17} /> Replay invitation
  </button>
</div>

              </div>}
              </div>
            </section>
          );
        })}
      </main>

      <section ref={this.envRef} className={`scene scene-envelope ${opened ? 'scene-gone' : 'scene-active'}${opening ? ' opening' : ''}`} aria-label={PAGES[0].label} aria-hidden={opened}>
        <Botanical side="left" />
        <Botanical side="right" />
              <div className="cover-content">
                <div className="cover-heading reveal"><Heading /><Ornament /><p className="pretitle">AN ENGAGEMENT INVITATION FOR YOU</p></div>
                <button className={`envelope ${opening ? 'envelope-open' : ''}`} type="button" onClick={openEnvelope} disabled={opening} aria-label="Open the engagement invitation">
                  <div className="env-shadow" />
                  <div className="env-back" />
                  <div className="env-letter">
                    <span className="env-letter-glyph">✧</span>
                    <span className="env-letter-name">{ENGAGEMENT.nameOne} <em>&amp;</em> {ENGAGEMENT.nameTwo}</span>
                    <span className="env-letter-date">{ENGAGEMENT.dateShort}</span>
                    <span className="env-letter-welcome">With the blessings of our families, we joyfully invite you to celebrate the beginning of our forever.</span>
                    <span className="env-letter-hint">Swipe down to explore the details</span>
                  </div>
                  <div className="env-left" /><div className="env-right" /><div className="env-bottom" />
                  <div className="env-flap" />
                  <div className="env-seal heart-seal" aria-hidden="true">
                    <span className="heart-seal-face">
                      <svg viewBox="0 0 100 86" aria-hidden="true">
                        <path d="M50 78C42 68 13 50 13 29C13 13 33 7 50 24C67 7 87 13 87 29C87 50 58 68 50 78Z" fill="#edb2c1" stroke="#fff5f7" strokeWidth="4"/>
                      </svg>
                      <b>A <i>&amp;</i> K</b>
                    </span>
                  </div>
                </button>
                <div className="open-invite reveal"><button type="button" onClick={openEnvelope} disabled={opening}>{opening ? 'OPENING YOUR INVITATION…' : 'TAP THE ENVELOPE TO OPEN'}</button><Ornament short /></div>
              </div>
      </section>

      <footer className="bottom-bar" onMouseEnter={() => { this.hovering = true; }} onMouseLeave={() => { this.hovering = false; }}>
        <div className="swipe-tip"><Icon name="arrow" size={16}/><span>{!opened ? 'OPEN TO BEGIN' : 'SWIPE OR SCROLL TO EXPLORE'}</span></div>
        <div className="playback"><button type="button" className="autoplay" onClick={() => { this.autoElapsed = 0; this.setState(({ auto: a }) => ({ auto: !a })); }} aria-pressed={auto} title={auto ? 'Pause auto scroll' : 'Enable auto scroll'}><Icon name={auto ? 'pause' : 'play'} size={16}/><span>{auto && page === RSVP_PAGE ? 'AUTO PAUSED FOR RSVP' : auto ? 'AUTO SCROLL ON' : 'AUTO SCROLL OFF'}</span></button></div>
      </footer>
      {opened && <nav className="scroll-arrow-controls" aria-label="Jump between invitation sections">
        <button type="button" onClick={back} aria-label="Previous section" disabled={page <= 1}><Icon name="up" size={18} /></button>
        <button type="button" onClick={forward} aria-label="Next section" disabled={page >= LAST && atEnd}><Icon name="down" size={18} /></button>
      </nav>}
      <div className={`playback-progress${showProgress ? ' is-on' : ''}`} aria-hidden="true"><span ref={this.progressRef} /></div>
      {notice && <div className="notice" role="status">{notice}</div>}
    </div>
    );
  }
}
export default App;

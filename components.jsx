// components.jsx — shared UI primitives for Кадр
// Loaded after data.jsx. Exports to window at the bottom.

// ── Icons ─────────────────────────────────────────────────────────────────
// Functional UI glyphs (stroke-based, Lucide-style geometry). Single source.
const ICON_PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  'bell-ring': '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/><path d="M2 8a8 8 0 0 1 2.4-5.7"/><path d="M22 8a8 8 0 0 0-2.4-5.7"/>',
  play: '<path d="M6 4.5v15l13-7.5z"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  'play-circle': '<circle cx="12" cy="12" r="9.5"/><path d="M10 8.5v7l6-3.5z"/>',
  heart: '<path d="M12 20s-7-4.6-9.3-9A4.8 4.8 0 0 1 12 6.5 4.8 4.8 0 0 1 21.3 11C19 15.4 12 20 12 20z"/>',
  thumbsUp: '<path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z"/><path d="M7 11l4-7a2 2 0 0 1 3.8.8V9h4.5a2 2 0 0 1 2 2.4l-1.4 7a2 2 0 0 1-2 1.6H7"/>',
  thumbsDown: '<path d="M17 13V4h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1z"/><path d="M17 13l-4 7a2 2 0 0 1-3.8-.8V15H4.7a2 2 0 0 1-2-2.4l1.4-7a2 2 0 0 1 2-1.6H17"/>',
  message: '<path d="M21 11.5a8 8 0 0 1-11.5 7.2L3 21l2.3-6.5A8 8 0 1 1 21 11.5z"/>',
  'message-circle': '<path d="M21 11.5a8 8 0 0 1-11.5 7.2L3 21l2.3-6.5A8 8 0 1 1 21 11.5z"/>',
  'message-square': '<path d="M21 4H3v13h5v4l5-4h8z"/>',
  share: '<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/>',
  send: '<path d="M22 3 2 10.5l7 2.5 2.5 7z"/><path d="m22 3-11 11"/>',
  more: '<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',
  check: '<path d="M4 12.5 9 17.5 20 6.5"/>',
  'chevron-left': '<path d="M15 5l-7 7 7 7"/>',
  'chevron-right': '<path d="M9 5l7 7-7 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7 5 5"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  link: '<path d="M9 15l6-6"/><path d="M11 6l1-1a4 4 0 0 1 6 6l-1 1"/><path d="M13 18l-1 1a4 4 0 0 1-6-6l1-1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  flame: '<path d="M12 3s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3 1-3s0 2 2 2c0-3 2-5 2-8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5 3.5 3.5M20.5 20.5 19 19M19 5l1.5-1.5M3.5 20.5 5 19"/>',
  moon: '<path d="M20 14a8 8 0 1 1-9.5-9.8A6.5 6.5 0 0 0 20 14z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  discord: '<path d="M8 6a16 16 0 0 1 8 0l1-1.5s3 1 4 3.5c1.5 4 1 9-1 11 0 0-1.5 1-3 1l-1-2"/><path d="M16 18a16 16 0 0 1-8 0l-1 2c-1.5 0-3-1-3-1-2-2-2.5-7-1-11C4 5.5 7 4.5 7 4.5L8 6"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  arrowRight: '<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.5 3 14 0 18-3-4-3-14 0-18z"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M13 6l4 4"/>',
  bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  sparkles: '<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z"/>',
};

function Icon({ name, size = 20, fill = false, className = '', style }) {
  const inner = ICON_PATHS[name] || '';
  return (
    <svg
      className={'ic ' + className} width={size} height={size} viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      style={style} aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}

// ── Avatar ──────────────────────────────────────────────────────────────────
function avatarGradient(seed) {
  const [a, b] = thumb(seed);
  return `linear-gradient(135deg, ${b}, ${a})`;
}

function Avatar({ name, seed = 0, src = null, size = 40, ring = false, accent }) {
  const initials = (name || '?').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div
      className="avatar" style={{
        width: size, height: size,
        background: src ? `url(${src}) center/cover` : avatarGradient(seed),
        boxShadow: ring ? `0 0 0 2px var(--bg), 0 0 0 4px ${accent || 'var(--accent)'}` : 'none',
        fontSize: size * 0.36,
      }}
    >
      {!src && initials}
    </div>
  );
}

// ── Thumbnail placeholder ─────────────────────────────────────────────────────
function Thumb({ seed = 0, vertical = false, label, dur, live = false, children }) {
  const [a, b] = thumb(seed);
  return (
    <div
      className={'thumb' + (vertical ? ' thumb--v' : '')}
      style={{ background: `linear-gradient(150deg, ${a}, ${b})` }}
    >
      <div className="thumb__grain" />
      <div className="thumb__sheen" />
      {label && <span className="thumb__cat">{label}</span>}
      {dur && <span className="thumb__dur">{dur}</span>}
      {live && <span className="thumb__live">LIVE</span>}
      <div className="thumb__play"><Icon name="play" size={vertical ? 22 : 26} fill /></div>
      {children}
    </div>
  );
}

// ── Buttons ───────────────────────────────────────────────────────────────────
function Button({ children, variant = 'primary', size = 'md', icon, onClick, className = '', style, type = 'button' }) {
  return (
    <button type={type} onClick={onClick} style={style}
      className={`btn btn--${variant} btn--${size} ${className}`}>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      {children && <span>{children}</span>}
    </button>
  );
}

function IconButton({ name, onClick, active = false, label, size = 20, className = '' }) {
  return (
    <button type="button" aria-label={label} onClick={onClick}
      className={`icon-btn ${active ? 'is-active' : ''} ${className}`}>
      <Icon name={name} size={size} fill={active} />
    </button>
  );
}

// ── Video card (grid) ───────────────────────────────────────────────────────
function VideoCard({ video, channel, onOpen, compact = false }) {
  return (
    <button type="button" className={'vcard' + (compact ? ' vcard--row' : '')}
      onClick={() => onOpen(video.id)}>
      <Thumb seed={video.seed} label={video.cat} dur={video.dur} />
      <div className="vcard__meta">
        {!compact && (
          <div className="vcard__ava">
            <Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={36} />
          </div>
        )}
        <div className="vcard__text">
          <div className="vcard__title">{video.title}</div>
          <div className="vcard__sub">{channel.name}{channel.verified && <Icon name="check" size={13} className="verified-mini" />}</div>
          <div className="vcard__stats">{formatCount(video.views)} просмотров · {video.age}</div>
        </div>
      </div>
    </button>
  );
}

// ── Short card (vertical) ─────────────────────────────────────────────────────
function ShortCard({ short, onOpen }) {
  return (
    <button type="button" className="scard" onClick={() => onOpen(short.id)}>
      <Thumb seed={short.seed} vertical dur="0:42" />
      <div className="scard__title">{short.title}</div>
      <div className="scard__views"><Icon name="play" size={11} fill /> {formatCount(short.views)}</div>
    </button>
  );
}

// ── Channel chip (friends) ────────────────────────────────────────────────────
function ChannelChip({ ch }) {
  const [sub, setSub] = React.useState(false);
  return (
    <div className="chip">
      <Avatar name={ch.name} seed={ch.seed} size={56} />
      <div className="chip__name">{ch.name}</div>
      <div className="chip__subs">{formatCount(ch.subs)}</div>
      <button type="button" className={'chip__btn' + (sub ? ' is-sub' : '')}
        onClick={() => setSub((s) => !s)}>
        {sub ? 'Вы подписаны' : 'Подписаться'}
      </button>
    </div>
  );
}

// ── Brand / logo ──────────────────────────────────────────────────────────────
function Logo({ onClick }) {
  return (
    <button type="button" className="logo" onClick={onClick}>
      <span className="logo__mark"><Icon name="play" size={15} fill /></span>
      <span className="logo__word">Кадр</span>
    </button>
  );
}

// ── Verified badge ──────────────────────────────────────────────────────────
function Verified({ size = 16 }) {
  return (
    <span className="verified" style={{ width: size, height: size }}>
      <Icon name="check" size={size * 0.62} />
    </span>
  );
}

Object.assign(window, {
  Icon, Avatar, avatarGradient, Thumb, Button, IconButton,
  VideoCard, ShortCard, ChannelChip, Logo, Verified,
});

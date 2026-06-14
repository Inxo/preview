// app.jsx — router, top app bar, global state, persistence, Tweaks
// Loaded last (after all page modules).

const LS = {
  get(k, fallback) {
    try { const v = localStorage.getItem('kadr_' + k); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(k, v) { try { localStorage.setItem('kadr_' + k, JSON.stringify(v)); } catch {} },
};

const FONT_PAIRS = {
  grotesk: { ui: "'Hanken Grotesk'", display: "'Schibsted Grotesk'" },
  humanist: { ui: "'Figtree'", display: "'Fraunces'" },
  geometric: { ui: "'Outfit'", display: "'Outfit'" },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "accent": "#2f6bff",
  "fontPair": "grotesk",
  "radius": 14,
  "density": "regular"
}/*EDITMODE-END*/;

// ── Top app bar ───────────────────────────────────────────────────────────────
function TopBar({ auth, onLogo, onSettings, onSignOut, channel }) {
  const [menu, setMenu] = React.useState(false);
  const [q, setQ] = React.useState('');
  React.useEffect(() => {
    const close = () => setMenu(false);
    if (menu) { window.addEventListener('click', close); return () => window.removeEventListener('click', close); }
  }, [menu]);

  return (
    <div className="topbar">
      <div className="topbar__l">
        <Logo onClick={onLogo} />
      </div>
      <div className="topbar__c">
        <div className="searchbar">
          <Icon name="search" size={18} className="searchbar__ico" />
          <input className="searchbar__input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск видео, каналов, шортсов" />
          {q && <button className="searchbar__clear" onClick={() => setQ('')}><Icon name="x" size={15} /></button>}
        </div>
      </div>
      <div className="topbar__r">
        <button className="btn btn--ghost btn--sm topbar__upload"><Icon name="upload" size={17} /><span>Загрузить</span></button>
        <button className="icon-btn topbar__bell"><Icon name="bell" size={20} /><span className="topbar__bell-dot" /></button>
        <div className="topbar__user" onClick={(e) => { e.stopPropagation(); setMenu((m) => !m); }}>
          <Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={36} />
          {menu && (
            <div className="usermenu" onClick={(e) => e.stopPropagation()}>
              <div className="usermenu__head">
                <Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={40} />
                <div>
                  <div className="usermenu__name">{auth?.login === 'guest' ? 'Гость' : channel.name}</div>
                  <div className="usermenu__handle">@{channel.handle}</div>
                </div>
              </div>
              <button className="usermenu__item" onClick={() => { setMenu(false); onLogo(); }}><Icon name="home" size={17} /> Мой канал</button>
              <button className="usermenu__item" onClick={() => { setMenu(false); onSettings(); }}><Icon name="settings" size={17} /> Настройки канала</button>
              <div className="usermenu__sep" />
              <button className="usermenu__item usermenu__item--danger" onClick={() => { setMenu(false); onSignOut(); }}><Icon name="arrowRight" size={17} /> Выйти</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = React.useState(() => LS.get('route', { page: 'auth', videoId: null }));
  const [channel, setChannelState] = React.useState(() => LS.get('channel', DEFAULT_CHANNEL));
  const [myVideos, setMyVideos] = React.useState(() => LS.get('myVideos', []));
  const [subscription, setSubState] = React.useState(() => LS.get('subscription', null));
  const [auth, setAuthState] = React.useState(() => LS.get('auth', null));
  const [modal, setModal] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  // persistence
  React.useEffect(() => LS.set('route', route), [route]);
  React.useEffect(() => LS.set('channel', channel), [channel]);
  React.useEffect(() => LS.set('myVideos', myVideos), [myVideos]);
  React.useEffect(() => LS.set('subscription', subscription), [subscription]);
  React.useEffect(() => LS.set('auth', auth), [auth]);

  const setChannel = (c) => setChannelState(c);

  // If not authed, force auth page
  const effectivePage = auth ? route.page : 'auth';

  const navigate = (page, videoId = null) => { setRoute({ page, videoId }); window.scrollTo({ top: 0 }); };
  const openVideo = (id) => navigate('watch', id);

  const fonts = FONT_PAIRS[t.fontPair] || FONT_PAIRS.grotesk;
  const rootStyle = {
    ['--accent']: t.accent,
    ['--radius']: t.radius + 'px',
    ['--radius-sm']: Math.max(6, t.radius - 6) + 'px',
    ['--font-ui']: fonts.ui + ', system-ui, sans-serif',
    ['--font-display']: fonts.display + ', ' + fonts.ui + ', sans-serif',
    ['--gap']: t.density === 'compact' ? '14px' : t.density === 'comfy' ? '28px' : '20px',
    ['--card-min']: t.density === 'compact' ? '230px' : t.density === 'comfy' ? '320px' : '270px',
  };

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2600); };

  const confirmSub = (cfg) => {
    setSubState(cfg);
    setModal(false);
    const names = cfg.channels.map((id) => NOTIFY_CHANNELS.find((c) => c.id === id)?.name).join(', ');
    flash('Уведомления включены: ' + names);
  };

  const handleSubscribe = () => {
    if (subscription) { setModal(true); } // edit settings
    else setModal(true);
  };

  const video = myVideos.find((v) => v.id === route.videoId) || videoById(route.videoId);

  const publishVideo = (v) => {
    setMyVideos((vs) => [v, ...vs]);
    navigate('channel');
    flash('Видео опубликовано: ' + v.title);
  };

  return (
    <div className="app" data-theme={t.theme} style={rootStyle}>
      <main className={'page-area' + (effectivePage === 'auth' ? ' page-area--full' : '')}>
        <div className="page-fade" key={effectivePage + (route.videoId || '')}>
          {effectivePage === 'auth' && (
            <AuthPage onAuth={(a) => { setAuthState(a); navigate('channel'); }} />
          )}
          {effectivePage === 'channel' && (
            <ChannelPage channel={channel} subscription={subscription} myVideos={myVideos}
              onSubscribe={handleSubscribe} onBell={() => setModal(true)}
              onOpenVideo={openVideo} onUpload={() => navigate('upload')} />
          )}
          {effectivePage === 'upload' && (
            <UploadPage channel={channel} onPublish={publishVideo} onCancel={() => navigate('channel')} />
          )}
          {effectivePage === 'watch' && (
            <WatchPage video={video} channel={channel} subscription={subscription}
              onSubscribe={handleSubscribe} onBell={() => setModal(true)}
              onOpenVideo={openVideo} onOpenChannel={() => navigate('channel')} />
          )}
          {effectivePage === 'settings' && (
            <SettingsPage channel={channel} setChannel={setChannel} onDone={() => navigate('channel')} />
          )}
        </div>
      </main>

      {effectivePage !== 'auth' && (
        <footer className="footer">
          <Logo onClick={() => navigate('channel')} />
          <span className="footer__copy">© 2026 Кадр</span>
          <button className="footer__link" onClick={() => navigate('settings')}>
            <Icon name="settings" size={16} /> Настройки канала
          </button>
        </footer>
      )}

      <SubscribeModal channel={channel} open={modal} current={subscription}
        onClose={() => setModal(false)} onConfirm={confirmSub} />

      {toast && (
        <div className="toast"><Icon name="bell-ring" size={17} /> {toast}</div>
      )}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Тема" />
        <TweakRadio label="Режим" value={t.theme} options={[{ value: 'dark', label: 'Тёмная' }, { value: 'light', label: 'Светлая' }]}
          onChange={(v) => setTweak('theme', v)} />
        <TweakColor label="Акцент интерфейса" value={t.accent}
          options={['#2f6bff', '#7c5cff', '#1fb6c9', '#2fb079', '#e0654a']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="Типографика" />
        <TweakSelect label="Шрифтовая пара" value={t.fontPair}
          options={[{ value: 'grotesk', label: 'Schibsted × Hanken' }, { value: 'humanist', label: 'Fraunces × Figtree' }, { value: 'geometric', label: 'Outfit' }]}
          onChange={(v) => setTweak('fontPair', v)} />
        <TweakSection label="Раскладка" />
        <TweakSlider label="Скругление" value={t.radius} min={4} max={24} unit="px" onChange={(v) => setTweak('radius', v)} />
        <TweakRadio label="Плотность" value={t.density} options={[{ value: 'compact', label: 'Плотно' }, { value: 'regular', label: 'Норма' }, { value: 'comfy', label: 'Просторно' }]}
          onChange={(v) => setTweak('density', v)} />
        <TweakSection label="Навигация" />
        <TweakButton label="На страницу входа" secondary onClick={() => { setAuthState(null); navigate('auth'); }} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

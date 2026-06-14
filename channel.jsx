// channel.jsx — the channel (YouTube-style) page
// Loaded after components + subscribe-modal.

const BANNER_STYLES = {
  aurora: 'linear-gradient(115deg, #10203f 0%, #1c3a6e 35%, #2f6bff 70%, #6f4bd6 100%)',
  dusk: 'linear-gradient(120deg, #2a1430 0%, #5a2350 45%, #c4566f 100%)',
  mono: 'linear-gradient(120deg, #15171c 0%, #2a2e38 60%, #444b59 100%)',
  sunset: 'linear-gradient(120deg, #2a1a08 0%, #7a3d12 45%, #e0863a 100%)',
};

function ChannelHeader({ channel, subscription, onSubscribe, onBell, onUpload }) {
  const subbed = !!subscription;
  return (
    <header className="ch-head">
      <div className="ch-banner" style={{ background: channel.banner ? `url(${channel.banner}) center/cover` : (BANNER_STYLES[channel.bannerStyle] || BANNER_STYLES.aurora) }}>
        <div className="ch-banner__fade" />
      </div>

      <div className="ch-id">
        <div className="ch-id__ava">
          <Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={132} ring accent={channel.accent} />
        </div>
        <div className="ch-id__info">
          <h1 className="ch-id__name">
            {channel.name}
            {channel.verified && <Verified size={22} />}
          </h1>
          <div className="ch-id__stats">
            <span className="ch-id__handle">@{channel.handle}</span>
            <span className="dot" />
            <span><b>{formatCount(channel.subscribers)}</b> подписчиков</span>
            <span className="dot" />
            <span>{channel.videosCount} видео</span>
          </div>
          <p className="ch-id__tagline">{channel.tagline}</p>
          <div className="ch-id__links">
            {channel.links.map((l, i) => (
              <a key={i} className="ch-link" href="#" onClick={(e) => e.preventDefault()}>
                <Icon name={l.label === 'Telegram' ? 'send' : l.label === 'Почта' ? 'mail' : 'globe'} size={14} />
                {l.url}
              </a>
            ))}
          </div>
        </div>

        <div className="ch-id__actions">
          {subbed ? (
            <div className="sub-group">
              <button className="btn btn--subbed btn--lg" onClick={onSubscribe}>
                <Icon name="check" size={18} /><span>Вы подписаны</span>
              </button>
              <button className="bell-btn is-on" onClick={onBell} aria-label="Настройки уведомлений">
                <Icon name="bell-ring" size={19} />
                <span className="bell-btn__dot" style={{ background: channel.accent }} />
              </button>
            </div>
          ) : (
            <button className="btn btn--primary btn--lg" onClick={onSubscribe}>
              <Icon name="bell" size={18} /><span>Подписаться</span>
            </button>
          )}
          <button className="btn btn--ghost btn--lg" onClick={onUpload}>
            <Icon name="upload" size={18} /><span>Загрузить</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function SubBadge({ subscription }) {
  if (!subscription) return null;
  const chs = subscription.channels.map((id) => NOTIFY_CHANNELS.find((c) => c.id === id)).filter(Boolean);
  return (
    <div className="subbadge">
      <Icon name="bell-ring" size={15} />
      <span>Уведомления включены:</span>
      <div className="subbadge__chips">
        {chs.map((c) => (
          <span key={c.id} className="subbadge__chip" style={{ background: c.color }} title={c.name}>
            <Icon name={c.glyph} size={12} />
          </span>
        ))}
      </div>
      <span className="subbadge__freq">{({ all: 'все видео', shorts: 'без шортсов', highlights: 'только важное' })[subscription.freq]}</span>
    </div>
  );
}

function SectionHead({ title, icon, action }) {
  return (
    <div className="sec-head">
      <h2 className="sec-head__title">{icon && <Icon name={icon} size={20} />}{title}</h2>
      {action && <button className="sec-head__action" onClick={action.onClick}>{action.label}<Icon name="chevron-right" size={16} /></button>}
    </div>
  );
}

// Horizontal shorts feed of vertical cards
function ShortsRail({ shorts, onOpen }) {
  const railRef = React.useRef(null);
  const scroll = (dir) => {
    railRef.current?.scrollBy({ left: dir * 520, behavior: 'smooth' });
  };
  return (
    <section className="sec">
      <SectionHead title="Шортсы" icon="flame" />
      <div className="rail-wrap">
        <button className="rail-nav rail-nav--l" onClick={() => scroll(-1)} aria-label="Назад"><Icon name="chevron-left" size={20} /></button>
        <div className="rail" ref={railRef}>
          {shorts.map((s) => <ShortCard key={s.id} short={s} onOpen={onOpen} />)}
        </div>
        <button className="rail-nav rail-nav--r" onClick={() => scroll(1)} aria-label="Вперёд"><Icon name="chevron-right" size={20} /></button>
      </div>
    </section>
  );
}

function ChannelPage({ channel, subscription, myVideos = [], onSubscribe, onBell, onOpenVideo, onUpload }) {
  const [tab, setTab] = React.useState('home');

  const allVideos = [...myVideos, ...VIDEOS];
  const fresh = allVideos.slice(0, 4);
  const recommended = allVideos.slice(4, 12);
  const sec = channel.sections || {};

  return (
    <div className="channel" style={{ ['--accent']: channel.accent }}>
      <ChannelHeader channel={channel} subscription={subscription}
        onSubscribe={onSubscribe} onBell={onBell} onUpload={onUpload} />

      <SubBadge subscription={subscription} />

      <div className="channel__body">
        {(tab === 'home' || tab === 'shorts') && sec.shorts !== false && (
          <ShortsRail shorts={SHORTS} onOpen={onOpenVideo} />
        )}

        {(tab === 'home' || tab === 'videos') && (
          <section className="sec">
            <SectionHead title="Свежие видео" icon="sparkles"
              action={{ label: 'Загрузить видео', onClick: onUpload }} />
            <div className="vgrid">
              {(tab === 'videos' ? allVideos : fresh).map((v) => (
                <VideoCard key={v.id} video={v} channel={channel} onOpen={onOpenVideo} />
              ))}
            </div>
          </section>
        )}

        {tab === 'home' && sec.recommended !== false && (
          <section className="sec">
            <SectionHead title="Рекомендуем" icon="play-circle" />
            <div className="vgrid">
              {recommended.map((v) => (
                <VideoCard key={v.id} video={v} channel={channel} onOpen={onOpenVideo} />
              ))}
            </div>
          </section>
        )}

        {(tab === 'home' || tab === 'about') && sec.friends !== false && (
          <section className="sec">
            <SectionHead title="Каналы-друзья" icon="user" />
            <div className="chips-row">
              {FRIENDS.map((f) => <ChannelChip key={f.handle} ch={f} />)}
            </div>
          </section>
        )}

        {tab === 'about' && (
          <section className="sec about">
            <div className="about__card">
              <h3>Описание</h3>
              <p>{channel.description}</p>
              <h3>Ссылки</h3>
              <div className="about__links">
                {channel.links.map((l, i) => (
                  <a key={i} href="#" onClick={(e) => e.preventDefault()} className="about__link">
                    <Icon name="link" size={15} /><b>{l.label}</b> {l.url}
                  </a>
                ))}
              </div>
              <div className="about__meta">
                <span><Icon name="user" size={15} /> {formatCount(channel.subscribers)} подписчиков</span>
                <span><Icon name="play-circle" size={15} /> {channel.videosCount} видео</span>
                <span><Icon name="clock" size={15} /> На Кадре с {channel.joined}</span>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { ChannelPage, BANNER_STYLES });

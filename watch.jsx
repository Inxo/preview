// watch.jsx — video player page (player + comments + recommendations)
// Loaded after components + subscribe-modal.

function Player({ video, accent }) {
  const [playing, setPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(18);
  const [a, b] = thumb(video.seed);

  React.useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + 0.25)), 80);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <div className="player" style={{ background: `linear-gradient(150deg, ${a}, ${b})` }}>
      <div className="thumb__grain" />
      <div className="player__sheen" />
      {!playing && (
        <button className="player__big" onClick={() => setPlaying(true)} aria-label="Смотреть">
          <Icon name="play" size={34} fill />
        </button>
      )}
      {playing && (
        <button className="player__pausezone" onClick={() => setPlaying(false)} aria-label="Пауза" />
      )}
      <div className="player__bar">
        <button className="player__ctrl" onClick={() => setPlaying((p) => !p)}>
          <Icon name={playing ? 'pause' : 'play'} size={18} fill />
        </button>
        <span className="player__time">{playing ? 'идёт показ' : 'пауза'}</span>
        <div className="player__track" onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setProgress(((e.clientX - r.left) / r.width) * 100);
        }}>
          <div className="player__fill" style={{ width: progress + '%', background: accent }} />
          <div className="player__knob" style={{ left: progress + '%', background: accent }} />
        </div>
        <span className="player__dur">{video.dur}</span>
        <button className="player__ctrl"><Icon name="settings" size={17} /></button>
      </div>
    </div>
  );
}

function Comment({ c, accent, depth = 0 }) {
  const [liked, setLiked] = React.useState(false);
  const [showReply, setShowReply] = React.useState(false);
  return (
    <div className={'cmt' + (depth ? ' cmt--reply' : '')}>
      <Avatar name={c.author} seed={c.seed} size={depth ? 32 : 40} />
      <div className="cmt__body">
        <div className="cmt__head">
          <span className={'cmt__author' + (c.owner ? ' is-owner' : '')}>{c.author}{c.owner && <span className="cmt__owner-tag">автор</span>}</span>
          <span className="cmt__time">{c.time}</span>
          {c.pinned && <span className="cmt__pin"><Icon name="bookmark" size={12} /> закреплено</span>}
        </div>
        <p className="cmt__text">{c.text}</p>
        <div className="cmt__actions">
          <button className={'cmt__like' + (liked ? ' is-on' : '')} onClick={() => setLiked((l) => !l)}>
            <Icon name="thumbsUp" size={15} fill={liked} /> {formatCount(c.likes + (liked ? 1 : 0))}
          </button>
          <button className="cmt__act"><Icon name="thumbsDown" size={15} /></button>
          <button className="cmt__reply" onClick={() => setShowReply((s) => !s)}>Ответить</button>
        </div>
        {showReply && (
          <div className="cmt__composer">
            <input className="cmt__input" placeholder={`Ответить ${c.author}…`} autoFocus />
            <button className="btn btn--primary btn--sm" onClick={() => setShowReply(false)}>Отправить</button>
          </div>
        )}
        {c.replies?.map((r) => <Comment key={r.id} c={r} accent={accent} depth={depth + 1} />)}
      </div>
    </div>
  );
}

function Comments({ accent, channel }) {
  const [comments, setComments] = React.useState(COMMENTS);
  const [draft, setDraft] = React.useState('');
  const [sort, setSort] = React.useState('top');

  const post = () => {
    if (!draft.trim()) return;
    setComments((cs) => [
      { id: 'new' + Date.now(), author: 'Вы', handle: 'you', seed: 7, time: 'только что', likes: 0, text: draft, replies: [] },
      ...cs,
    ]);
    setDraft('');
  };

  const sorted = sort === 'top'
    ? [...comments].sort((x, y) => (y.pinned ? 1 : 0) - (x.pinned ? 1 : 0) || y.likes - x.likes)
    : comments;

  return (
    <section className="comments">
      <div className="comments__head">
        <h3>{comments.length} комментариев</h3>
        <div className="comments__sort">
          <button className={sort === 'top' ? 'is-on' : ''} onClick={() => setSort('top')}>Популярные</button>
          <button className={sort === 'new' ? 'is-on' : ''} onClick={() => setSort('new')}>Новые</button>
        </div>
      </div>

      <div className="cmt__composer cmt__composer--main">
        <Avatar name="Вы" seed={7} size={40} />
        <div className="cmt__composer-field">
          <input className="cmt__input" placeholder="Оставьте комментарий…"
            value={draft} onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && post()} />
          <button className="btn btn--primary btn--sm" disabled={!draft.trim()} onClick={post}>
            <Icon name="send" size={15} /> Отправить
          </button>
        </div>
      </div>

      <div className="comments__list">
        {sorted.map((c) => <Comment key={c.id} c={c} accent={accent} />)}
      </div>
    </section>
  );
}

function WatchPage({ video, channel, subscription, onSubscribe, onBell, onOpenVideo, onOpenChannel }) {
  const [liked, setLiked] = React.useState(false);
  const [disliked, setDisliked] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [expand, setExpand] = React.useState(false);
  const accent = channel.accent;
  const recos = VIDEOS.filter((v) => v.id !== video.id);
  const subbed = !!subscription;

  return (
    <div className="watch" style={{ ['--accent']: accent }}>
      <div className="watch__main">
        <Player video={video} accent={accent} />

        <h1 className="watch__title">{video.title}</h1>

        <div className="watch__bar">
          <button className="watch__ch" onClick={onOpenChannel}>
            <Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={46} />
            <span className="watch__ch-text">
              <span className="watch__ch-name">{channel.name}{channel.verified && <Verified size={15} />}</span>
              <span className="watch__ch-subs">{formatCount(channel.subscribers)} подписчиков</span>
            </span>
          </button>

          <div className="watch__ch-actions">
            {subbed ? (
              <div className="sub-group">
                <button className="btn btn--subbed btn--md" onClick={onSubscribe}><Icon name="check" size={17} /><span>Вы подписаны</span></button>
                <button className="bell-btn is-on" onClick={onBell} aria-label="Уведомления"><Icon name="bell-ring" size={17} /><span className="bell-btn__dot" style={{ background: accent }} /></button>
              </div>
            ) : (
              <button className="btn btn--primary btn--md" onClick={onSubscribe}><Icon name="bell" size={17} /><span>Подписаться</span></button>
            )}
          </div>

          <div className="watch__tools">
            <div className="pill">
              <button className={'pill__btn' + (liked ? ' is-on' : '')} onClick={() => { setLiked(!liked); setDisliked(false); }}>
                <Icon name="thumbsUp" size={18} fill={liked} /> {formatCount(Math.round(video.views * 0.04) + (liked ? 1 : 0))}
              </button>
              <span className="pill__sep" />
              <button className={'pill__btn' + (disliked ? ' is-on' : '')} onClick={() => { setDisliked(!disliked); setLiked(false); }}>
                <Icon name="thumbsDown" size={18} fill={disliked} />
              </button>
            </div>
            <button className="pill pill--single"><Icon name="share" size={17} /> Поделиться</button>
            <button className={'pill pill--single' + (saved ? ' is-on' : '')} onClick={() => setSaved(!saved)}>
              <Icon name="bookmark" size={17} fill={saved} /> {saved ? 'В коллекции' : 'Сохранить'}
            </button>
          </div>
        </div>

        <div className={'watch__desc' + (expand ? ' is-open' : '')} onClick={() => setExpand((e) => !e)}>
          <div className="watch__desc-stats">
            <b>{formatCount(video.views)} просмотров</b> · {video.age} · <span className="watch__cat">#{video.cat}</span>
          </div>
          <p className="watch__desc-text">
            {channel.description} В этом выпуске показываем весь процесс от первой идеи до финального монтажа — без воды и рекламных вставок.
            {expand && ' Таймкоды, ссылки на технику и пресеты — в закреплённом комментарии. Если ролик зашёл, подпишитесь на уведомления, чтобы не пропустить следующий.'}
          </p>
          <button className="watch__desc-toggle">{expand ? 'Свернуть' : 'Ещё'}</button>
        </div>

        <Comments accent={accent} channel={channel} />
      </div>

      <aside className="watch__side">
        <div className="watch__side-head">Смотрите также</div>
        {recos.map((v) => (
          <button key={v.id} className="reco" onClick={() => onOpenVideo(v.id)}>
            <Thumb seed={v.seed} dur={v.dur} />
            <div className="reco__meta">
              <div className="reco__title">{v.title}</div>
              <div className="reco__ch">{channel.name}{channel.verified && <Icon name="check" size={12} className="verified-mini" />}</div>
              <div className="reco__stats">{formatCount(v.views)} просмотров · {v.age}</div>
            </div>
          </button>
        ))}
      </aside>
    </div>
  );
}

Object.assign(window, { WatchPage });

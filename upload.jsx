// upload.jsx — publish a video, with live preview
// Loaded after components + settings (reuses .settings layout + .swatch styles).

const UPLOAD_ACCENTS = ['#2f6bff', '#7c5cff', '#1fb6c9', '#2fb079', '#e0863a', '#e0654a', '#d65a8e', '#8a93a6'];

function UploadPage({ channel, onPublish, onCancel }) {
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [cat, setCat] = React.useState('');
  const [seed, setSeed] = React.useState(0);
  const [accent, setAccent] = React.useState(channel.accent);

  const canPublish = title.trim().length > 0;
  const publish = () => {
    if (!canPublish) return;
    onPublish({
      id: 'u' + Date.now(),
      title: title.trim(),
      description: description.trim(),
      cat: cat.trim() || 'Новое',
      dur: '0:00',
      views: 0,
      age: 'только что',
      seed,
      accent,
      custom: true,
    });
  };

  const [pa, pb] = thumb(seed);

  return (
    <div className="settings upload" style={{ ['--accent']: accent }}>
      <div className="settings__head">
        <button className="back-btn" onClick={onCancel}><Icon name="chevron-left" size={18} /> К каналу</button>
        <h1>Загрузка видео</h1>
        <button className="btn btn--primary btn--md" disabled={!canPublish} onClick={publish}>
          <Icon name="upload" size={17} /><span>Опубликовать</span>
        </button>
      </div>

      <div className="settings__grid">
        <div className="settings__form">
          {/* FILE (decorative) */}
          <section className="sblock">
            <h2 className="sblock__title">Файл</h2>
            <div className="dropzone">
              <span className="dropzone__icon"><Icon name="upload" size={24} /></span>
              <span className="dropzone__title">Перетащите видео сюда</span>
              <span className="dropzone__hint">MP4, MOV, WebM до 4 ГБ — или выберите файл</span>
            </div>
          </section>

          {/* DETAILS */}
          <section className="sblock">
            <h2 className="sblock__title">Детали</h2>
            <label className="field">
              <span className="field__label">Название видео <span className="field__count">{title.length}/100</span></span>
              <input className="field__input" value={title} maxLength={100}
                placeholder="Например: Как я снял ролик на один объектив"
                onChange={(e) => setTitle(e.target.value)} />
            </label>
            <label className="field">
              <span className="field__label">Описание</span>
              <textarea className="field__input field__area" rows={5} value={description}
                placeholder="О чём видео, таймкоды, ссылки на технику…"
                onChange={(e) => setDescription(e.target.value)} />
            </label>
            <label className="field">
              <span className="field__label">Категория</span>
              <input className="field__input" value={cat}
                placeholder="Техника, Путешествия, Еда…"
                onChange={(e) => setCat(e.target.value)} />
            </label>
          </section>

          {/* THUMBNAIL BACKGROUND */}
          <section className="sblock">
            <h2 className="sblock__title">Фон плейсхолдера</h2>
            <p className="sblock__hint">Обложка видео, пока вы не загрузили свою.</p>
            <div className="palette-row">
              {THUMB_PALETTES.map((p, i) => (
                <button key={i} type="button"
                  className={'palette' + (seed === i ? ' is-on' : '')}
                  style={{ background: `linear-gradient(150deg, ${p[0]}, ${p[1]})` }}
                  onClick={() => setSeed(i)} aria-label={'Фон ' + (i + 1)}>
                  {seed === i && <Icon name="check" size={15} />}
                </button>
              ))}
            </div>
          </section>

          {/* ACCENT */}
          <section className="sblock">
            <h2 className="sblock__title">Акцентный цвет</h2>
            <p className="sblock__hint">Цвет кнопки воспроизведения и полосы прогресса.</p>
            <div className="swatch-row">
              {UPLOAD_ACCENTS.map((c) => (
                <button key={c} type="button" className={'swatch' + (accent === c ? ' is-on' : '')}
                  style={{ background: c }} onClick={() => setAccent(c)}>
                  {accent === c && <Icon name="check" size={15} />}
                </button>
              ))}
              <label className="swatch swatch--custom" style={{ background: accent }}>
                <Icon name="edit" size={14} />
                <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} />
              </label>
            </div>
          </section>
        </div>

        {/* LIVE PREVIEW */}
        <aside className="settings__preview">
          <div className="settings__preview-sticky">
            <div className="preview-label"><Icon name="eye" size={14} /> Как увидят зрители</div>
            <div className="up-prev">
              <div className="up-prev__player" style={{ background: `linear-gradient(150deg, ${pa}, ${pb})` }}>
                <div className="thumb__grain" />
                <div className="player__sheen" />
                {cat.trim() && <span className="up-prev__cat">{cat.trim()}</span>}
                <span className="up-prev__dur">0:00</span>
                <div className="up-prev__play" style={{ background: accent }}><Icon name="play" size={26} fill /></div>
              </div>
              <div className="up-prev__row">
                <Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={40} />
                <div className="up-prev__text">
                  <div className="up-prev__title">{title.trim() || 'Название вашего видео'}</div>
                  <div className="up-prev__sub">{channel.name}{channel.verified && <Icon name="check" size={13} className="verified-mini" />}</div>
                  <div className="up-prev__stats">0 просмотров · только что</div>
                </div>
              </div>
              {description.trim() && <p className="up-prev__desc">{description.trim()}</p>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

Object.assign(window, { UploadPage });

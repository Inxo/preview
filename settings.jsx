// settings.jsx — channel customization with live preview
// Loaded after components + channel (uses BANNER_STYLES).

const ACCENT_SWATCHES = ['#2f6bff', '#7c5cff', '#1fb6c9', '#2fb079', '#e0863a', '#e0654a', '#d65a8e', '#8a93a6'];
const BG_OPTIONS = [
  ['cinematic', 'Кинематограф'],
  ['solid', 'Сплошной'],
  ['mesh', 'Сетка света'],
  ['grid', 'Линии'],
];

function FilePick({ label, hint, onPick }) {
  const ref = React.useRef(null);
  return (
    <>
      <button type="button" className="filepick" onClick={() => ref.current?.click()}>
        <Icon name="upload" size={16} /> {label}
        {hint && <span className="filepick__hint">{hint}</span>}
      </button>
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => onPick(r.result);
        r.readAsDataURL(f);
      }} />
    </>
  );
}

function SettingsPage({ channel, setChannel, onDone }) {
  const set = (patch) => setChannel({ ...channel, ...patch });
  const sec = channel.sections || {};
  const setSec = (key, on) => set({ sections: { ...{ shorts: true, recommended: true, friends: true }, ...sec, [key]: on } });
  const setLink = (i, patch) => {
    const links = channel.links.map((l, j) => (j === i ? { ...l, ...patch } : l));
    set({ links });
  };

  return (
    <div className="settings" style={{ ['--accent']: channel.accent }}>
      <div className="settings__head">
        <button className="back-btn" onClick={onDone}><Icon name="chevron-left" size={18} /> К каналу</button>
        <h1>Настройки канала</h1>
        <button className="btn btn--primary btn--md" onClick={onDone}><Icon name="check" size={17} /><span>Готово</span></button>
      </div>

      <div className="settings__grid">
        <div className="settings__form">
          {/* IDENTITY */}
          <section className="sblock">
            <h2 className="sblock__title">Идентичность</h2>
            <label className="field">
              <span className="field__label">Название канала</span>
              <input className="field__input" value={channel.name} maxLength={40}
                onChange={(e) => set({ name: e.target.value })} />
            </label>
            <label className="field">
              <span className="field__label">Имя пользователя</span>
              <div className="field__wrap"><span className="field__prefix">@</span>
                <input className="field__input field__input--prefix" value={channel.handle}
                  onChange={(e) => set({ handle: e.target.value.replace(/\s/g, '').toLowerCase() })} />
              </div>
            </label>
            <label className="field">
              <span className="field__label">Слоган <span className="field__count">{channel.tagline.length}/80</span></span>
              <input className="field__input" value={channel.tagline} maxLength={80}
                onChange={(e) => set({ tagline: e.target.value })} />
            </label>
            <label className="field">
              <span className="field__label">Описание</span>
              <textarea className="field__input field__area" rows={4} value={channel.description}
                onChange={(e) => set({ description: e.target.value })} />
            </label>
            <label className="check check--row">
              <input type="checkbox" checked={channel.verified} onChange={(e) => set({ verified: e.target.checked })} />
              <span>Показывать значок подтверждения</span>
            </label>
          </section>

          {/* AVATAR */}
          <section className="sblock">
            <h2 className="sblock__title">Аватар</h2>
            <div className="ava-row">
              <Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={72} ring accent={channel.accent} />
              <div className="ava-row__ctrl">
                <FilePick label="Загрузить фото" hint="PNG, JPG до 4 МБ" onPick={(d) => set({ avatar: d })} />
                {channel.avatar && <button className="link-btn" onClick={() => set({ avatar: null })}>Убрать загрузку</button>}
                <div className="seed-row">
                  <span className="field__label">или градиент:</span>
                  {[5, 1, 3, 6, 9, 11].map((s) => (
                    <button key={s} type="button" className={'seed-dot' + (!channel.avatar && channel.avatarSeed === s ? ' is-on' : '')}
                      style={{ background: avatarGradient(s) }} onClick={() => set({ avatar: null, avatarSeed: s })} aria-label={'Градиент ' + s} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* BANNER */}
          <section className="sblock">
            <h2 className="sblock__title">Баннер / обложка</h2>
            <div className="banner-prev" style={{ background: channel.banner ? `url(${channel.banner}) center/cover` : BANNER_STYLES[channel.bannerStyle] }} />
            <div className="opt-row">
              {Object.keys(BANNER_STYLES).map((k) => (
                <button key={k} type="button" className={'opt-tile' + (!channel.banner && channel.bannerStyle === k ? ' is-on' : '')}
                  style={{ background: BANNER_STYLES[k] }} onClick={() => set({ banner: null, bannerStyle: k })}>
                  {!channel.banner && channel.bannerStyle === k && <Icon name="check" size={16} />}
                </button>
              ))}
            </div>
            <div className="ava-row__ctrl">
              <FilePick label="Загрузить свой баннер" hint="2560×460 рекомендуется" onPick={(d) => set({ banner: d })} />
              {channel.banner && <button className="link-btn" onClick={() => set({ banner: null })}>Убрать загрузку</button>}
            </div>
          </section>

          {/* ACCENT */}
          <section className="sblock">
            <h2 className="sblock__title">Акцентный цвет</h2>
            <p className="sblock__hint">Влияет на кнопки, ссылки и активные элементы вашего канала.</p>
            <div className="swatch-row">
              {ACCENT_SWATCHES.map((c) => (
                <button key={c} type="button" className={'swatch' + (channel.accent === c ? ' is-on' : '')}
                  style={{ background: c }} onClick={() => set({ accent: c })}>
                  {channel.accent === c && <Icon name="check" size={15} />}
                </button>
              ))}
              <label className="swatch swatch--custom" style={{ background: channel.accent }}>
                <Icon name="edit" size={14} />
                <input type="color" value={channel.accent} onChange={(e) => set({ accent: e.target.value })} />
              </label>
            </div>
          </section>

          {/* BACKGROUND */}
          <section className="sblock">
            <h2 className="sblock__title">Фон страницы</h2>
            <div className="opt-row opt-row--bg">
              {BG_OPTIONS.map(([k, label]) => (
                <button key={k} type="button" className={'bg-tile bg-tile--' + k + (channel.background === k ? ' is-on' : '')}
                  onClick={() => set({ background: k })}>
                  <span className="bg-tile__label">{label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* SECTIONS */}
          <section className="sblock">
            <h2 className="sblock__title">Разделы на канале</h2>
            <p className="sblock__hint">Скройте блоки, которые не нужны на главной странице канала.</p>
            <div className="toggle-list">
              <label className="check check--row">
                <input type="checkbox" checked={sec.shorts !== false} onChange={(e) => setSec('shorts', e.target.checked)} />
                <span>Шортсы</span>
              </label>
              <label className="check check--row">
                <input type="checkbox" checked={sec.recommended !== false} onChange={(e) => setSec('recommended', e.target.checked)} />
                <span>Рекомендуем</span>
              </label>
              <label className="check check--row">
                <input type="checkbox" checked={sec.friends !== false} onChange={(e) => setSec('friends', e.target.checked)} />
                <span>Каналы-друзья</span>
              </label>
            </div>
          </section>

          {/* LINKS */}
          <section className="sblock">
            <h2 className="sblock__title">Ссылки</h2>
            {channel.links.map((l, i) => (
              <div key={i} className="link-edit">
                <input className="field__input link-edit__label" value={l.label} placeholder="Название"
                  onChange={(e) => setLink(i, { label: e.target.value })} />
                <input className="field__input link-edit__url" value={l.url} placeholder="ссылка"
                  onChange={(e) => setLink(i, { url: e.target.value })} />
                <button className="icon-btn" onClick={() => set({ links: channel.links.filter((_, j) => j !== i) })} aria-label="Удалить"><Icon name="x" size={16} /></button>
              </div>
            ))}
            {channel.links.length < 5 && (
              <button className="add-link" onClick={() => set({ links: [...channel.links, { label: '', url: '' }] })}>
                <Icon name="plus" size={16} /> Добавить ссылку
              </button>
            )}
          </section>
        </div>

        {/* LIVE PREVIEW */}
        <aside className="settings__preview">
          <div className="settings__preview-sticky">
            <div className="preview-label"><Icon name="eye" size={14} /> Живое превью</div>
            <div className="mini-ch" data-bg={channel.background} style={{ ['--accent']: channel.accent }}>
              <div className="mini-ch__banner" style={{ background: channel.banner ? `url(${channel.banner}) center/cover` : BANNER_STYLES[channel.bannerStyle] }} />
              <div className="mini-ch__body">
                <div className="mini-ch__ava"><Avatar name={channel.name} seed={channel.avatarSeed} src={channel.avatar} size={64} ring accent={channel.accent} /></div>
                <div className="mini-ch__name">{channel.name || 'Название канала'}{channel.verified && <Verified size={15} />}</div>
                <div className="mini-ch__handle">@{channel.handle || 'handle'} · {formatCount(channel.subscribers)} подписчиков</div>
                <div className="mini-ch__tag">{channel.tagline}</div>
                <button className="mini-ch__sub">Подписаться</button>
                <div className="mini-ch__grid">
                  {[0, 2, 4].map((s) => (
                    <div key={s} className="mini-ch__card">
                      <div className="mini-ch__thumb" style={{ background: `linear-gradient(150deg, ${thumb(s)[0]}, ${thumb(s)[1]})` }} />
                      <div className="mini-ch__line" />
                      <div className="mini-ch__line mini-ch__line--short" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

Object.assign(window, { SettingsPage });

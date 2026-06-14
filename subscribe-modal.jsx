// subscribe-modal.jsx — notification-channel chooser shown on Subscribe
// Loaded after components.jsx.

function SubscribeModal({ channel, open, onClose, onConfirm, current }) {
  const [picked, setPicked] = React.useState(current?.channels || ['email']);
  const [contact, setContact] = React.useState(current?.contact || '');
  const [freq, setFreq] = React.useState(current?.freq || 'all');

  React.useEffect(() => {
    if (open) {
      setPicked(current?.channels || ['email']);
      setContact(current?.contact || '');
      setFreq(current?.freq || 'all');
    }
  }, [open]);

  if (!open) return null;

  const toggle = (id) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const primary = NOTIFY_CHANNELS.find((c) => c.id === picked[0]);
  const contactPlaceholder = picked.includes('email')
    ? 'you@email.com'
    : picked.length ? 'Никнейм или телефон для бота' : '';

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal__head">
          <div className="modal__bell"><Icon name="bell-ring" size={20} /></div>
          <div>
            <div className="modal__title">Уведомления о новых видео</div>
            <div className="modal__sub">Канал «{channel.name}» — выберите, куда присылать</div>
          </div>
          <button className="modal__x" onClick={onClose} aria-label="Закрыть"><Icon name="x" size={18} /></button>
        </div>

        <div className="modal__body">
          <div className="notify-grid">
            {NOTIFY_CHANNELS.map((c) => {
              const on = picked.includes(c.id);
              return (
                <button key={c.id} type="button"
                  className={'notify' + (on ? ' is-on' : '')}
                  onClick={() => toggle(c.id)}>
                  <span className="notify__icon" style={{ background: on ? c.color : 'var(--surface-2)', color: on ? '#fff' : c.color }}>
                    <Icon name={c.glyph} size={20} fill={false} />
                  </span>
                  <span className="notify__text">
                    <span className="notify__name">{c.name}</span>
                    <span className="notify__hint">{c.hint}</span>
                  </span>
                  <span className={'notify__check' + (on ? ' is-on' : '')}>
                    {on && <Icon name="check" size={13} />}
                  </span>
                </button>
              );
            })}
          </div>

          {picked.length > 0 && (
            <label className="field">
              <span className="field__label">
                {picked.includes('email') ? 'Адрес почты' : `Контакт для ${primary?.name || 'бота'}`}
              </span>
              <input className="field__input" value={contact} placeholder={contactPlaceholder}
                onChange={(e) => setContact(e.target.value)} />
              {!picked.includes('email') && (
                <span className="field__help">Откроем бота — подтвердите подписку одним нажатием.</span>
              )}
            </label>
          )}

          <div className="seg-field">
            <span className="field__label">Что присылать</span>
            <div className="seg">
              {[
                ['all', 'Все видео'],
                ['shorts', 'Без шортсов'],
                ['highlights', 'Только важное'],
              ].map(([v, l]) => (
                <button key={v} type="button" className={'seg__btn' + (freq === v ? ' is-on' : '')}
                  onClick={() => setFreq(v)}>{l}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal__foot">
          <button className="btn btn--ghost btn--md" onClick={onClose}>Отмена</button>
          <button className="btn btn--primary btn--md" disabled={picked.length === 0}
            onClick={() => onConfirm({ channels: picked, contact, freq })}>
            <Icon name="check" size={18} /><span>Включить уведомления</span>
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SubscribeModal });

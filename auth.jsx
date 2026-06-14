// auth.jsx — login / register screen (login + password)
// Loaded after components.

function AuthPage({ onAuth }) {
  const [mode, setMode] = React.useState('login'); // login | register
  const [login, setLogin] = React.useState('');
  const [pass, setPass] = React.useState('');
  const [pass2, setPass2] = React.useState('');
  const [show, setShow] = React.useState(false);
  const [touched, setTouched] = React.useState(false);

  const errLogin = touched && login.trim().length < 3 ? 'Минимум 3 символа' : '';
  const errPass = touched && pass.length < 6 ? 'Минимум 6 символов' : '';
  const errPass2 = touched && mode === 'register' && pass2 !== pass ? 'Пароли не совпадают' : '';
  const valid = login.trim().length >= 3 && pass.length >= 6 && (mode === 'login' || pass2 === pass);

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (valid) onAuth({ login });
  };

  return (
    <div className="auth">
      <div className="auth__art">
        <div className="auth__art-bg" />
        <div className="auth__art-grain" />
        <div className="auth__art-inner">
          <div className="logo logo--lg">
            <span className="logo__mark"><Icon name="play" size={22} fill /></span>
            <span className="logo__word">Кадр</span>
          </div>
          <h2 className="auth__art-title">Ваше видео.<br />Ваша аудитория.<br />Ваши правила.</h2>
          <p className="auth__art-sub">Заведите канал, настройте его под себя и оповещайте зрителей о новых видео по почте, в Telegram, WhatsApp, LINE или Discord.</p>
          <div className="auth__art-row">
            {NOTIFY_CHANNELS.map((c) => (
              <span key={c.id} className="auth__art-chip" style={{ background: c.color }} title={c.name}>
                <Icon name={c.glyph} size={16} />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="auth__form-wrap">
        <form className="auth__form" onSubmit={submit}>
          <div className="auth__switch">
            <button type="button" className={mode === 'login' ? 'is-on' : ''} onClick={() => setMode('login')}>Вход</button>
            <button type="button" className={mode === 'register' ? 'is-on' : ''} onClick={() => setMode('register')}>Регистрация</button>
            <span className="auth__switch-thumb" style={{ left: mode === 'login' ? '3px' : '50%' }} />
          </div>

          <h1 className="auth__title">{mode === 'login' ? 'С возвращением' : 'Создайте канал'}</h1>
          <p className="auth__subtitle">{mode === 'login' ? 'Войдите, чтобы продолжить смотреть и публиковать' : 'Логин и пароль — всё, что нужно для старта'}</p>

          <label className="field">
            <span className="field__label">Логин</span>
            <div className="field__wrap">
              <Icon name="user" size={18} className="field__ico" />
              <input className="field__input field__input--ico" value={login} onChange={(e) => setLogin(e.target.value)}
                placeholder="orbita_media" autoComplete="username" />
            </div>
            {errLogin && <span className="field__err">{errLogin}</span>}
          </label>

          <label className="field">
            <span className="field__label">Пароль</span>
            <div className="field__wrap">
              <Icon name="lock" size={18} className="field__ico" />
              <input className="field__input field__input--ico" type={show ? 'text' : 'password'} value={pass}
                onChange={(e) => setPass(e.target.value)} placeholder="••••••••" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
              <button type="button" className="field__eye" onClick={() => setShow((s) => !s)} aria-label="Показать пароль">
                <Icon name="eye" size={18} />
              </button>
            </div>
            {errPass && <span className="field__err">{errPass}</span>}
          </label>

          {mode === 'register' && (
            <label className="field">
              <span className="field__label">Повторите пароль</span>
              <div className="field__wrap">
                <Icon name="lock" size={18} className="field__ico" />
                <input className="field__input field__input--ico" type={show ? 'text' : 'password'} value={pass2}
                  onChange={(e) => setPass2(e.target.value)} placeholder="••••••••" autoComplete="new-password" />
              </div>
              {errPass2 && <span className="field__err">{errPass2}</span>}
            </label>
          )}

          {mode === 'login' && (
            <div className="auth__row">
              <label className="check"><input type="checkbox" defaultChecked /> <span>Запомнить меня</span></label>
              <a href="#" onClick={(e) => e.preventDefault()} className="auth__forgot">Забыли пароль?</a>
            </div>
          )}

          <button type="submit" className="btn btn--primary btn--lg auth__submit">
            <span>{mode === 'login' ? 'Войти' : 'Создать канал'}</span><Icon name="arrowRight" size={18} />
          </button>

          <div className="auth__alt">
            {mode === 'login' ? 'Ещё нет канала? ' : 'Уже есть аккаунт? '}
            <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
              {mode === 'login' ? 'Зарегистрируйтесь' : 'Войдите'}
            </button>
          </div>
          <button type="button" className="auth__skip" onClick={() => onAuth({ login: 'guest' })}>
            Продолжить как гость
          </button>
        </form>
      </div>
    </div>
  );
}

Object.assign(window, { AuthPage });

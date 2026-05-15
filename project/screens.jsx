// screens.jsx — the seven onboarding screens

const { useState, useEffect, useRef } = React;

// ─────────────────────────────────────────────────────────────
// 1. WELCOME
// ─────────────────────────────────────────────────────────────
function WelcomeScreen({ onNext, onLogin }) {
  return (
    <div className="screen welcome">
      <button className="welcome-top" type="button" onClick={onLogin}>
        Giriş yap
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <path d="M3 6h6M6.5 3L9 6 6.5 9"
            stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="welcome-hero">
        <div className="welcome-leaf">
          <img src="assets/favicon.png" alt="" />
        </div>
        <div className="welcome-text fade-enter">
          <div className="welcome-eyebrow">
            <span className="pulse"></span>
            Yeni nesil beslenme koçu
          </div>
          <h1 className="display" style={{ fontSize: 44, lineHeight: 1 }}>
            Sağlıklı<br />yaşam <span className="accent">seninle</span><span className="period">.</span>
          </h1>
          <p className="subhead" style={{ maxWidth: 320 }}>
            Hedeflerine özel kişisel beslenme planı, su takibi ve günlük ilerleme — hepsi bir arada.
          </p>
        </div>
      </div>
      <div className="bottom-actions">
        <PrimaryButton onClick={onNext}>Hemen Başla</PrimaryButton>
        <p className="terms">
          Devam ederek <a href="#">Kullanım Şartları</a> ve <a href="#">Gizlilik Politikası</a>'nı kabul edersin.
        </p>
      </div>
    </div>);

}

// ─────────────────────────────────────────────────────────────
// 2. GOAL
// ─────────────────────────────────────────────────────────────
const GOALS = [
{ id: 'lose', title: 'Kilo ver', desc: 'Yağ yakımına odaklı plan', Icon: IconLoseWeight },
{ id: 'gain', title: 'Kilo al', desc: 'Sağlıklı kalori fazlası', Icon: IconGainWeight },
{ id: 'maintain', title: 'Kilonu koru', desc: 'Dengeli sürdürülebilir', Icon: IconMaintain },
{ id: 'muscle', title: 'Kas yap', desc: 'Protein ağırlıklı program', Icon: IconMuscle }];


function GoalScreen({ value, onChange, onNext, onBack }) {
  return (
    <div className="screen slide-enter">
      <TopBar step={1} total={5} />
      <ProgressDots step={1} total={5} />
      <div className="body-pad" style={{ paddingTop: 8, paddingBottom: 18 }}>
        <Display>
          Hedefin <span className="accent">ne</span><span className="period">?</span>
        </Display>
        <Subhead>Sana en uygun planı seçebilmemiz için biraz bilgi alalım.</Subhead>
      </div>
      <div className="goal-grid">
        {GOALS.map((g) => {
          const sel = value === g.id;
          return (
            <div key={g.id}
            className={`card goal-card ${sel ? 'selected' : ''}`}
            onClick={() => onChange(g.id)}>
              <div className="check">{sel && <Check />}</div>
              <div className="goal-icon"><g.Icon /></div>
              <div className="goal-title">{g.title}</div>
              <div className="goal-desc">{g.desc}</div>
            </div>);

        })}
      </div>
      <div className="bottom-actions">
        <PrimaryButton onClick={onNext} disabled={!value}>Devam Et</PrimaryButton>
      </div>
    </div>);

}

// ─────────────────────────────────────────────────────────────
// 3. GENDER
// ─────────────────────────────────────────────────────────────
function GenderScreen({ value, onChange, onNext, onBack }) {
  return (
    <div className="screen slide-enter">
      <TopBar step={2} total={5} />
      <ProgressDots step={2} total={5} />
      <div className="body-pad" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <Display>
          Cinsiyetin<span className="period">?</span>
        </Display>
        <Subhead>Kalori ve makro hesaplamalarımız için kullanırız. İstersen sonra değiştirebilirsin.</Subhead>
      </div>
      <div className="gender-grid">
        {[
        { id: 'female', label: 'Kadın', Figure: FigureFemale },
        { id: 'male', label: 'Erkek', Figure: FigureMale }].
        map((o) => {
          const sel = value === o.id;
          return (
            <div key={o.id}
            className={`card gender-card ${sel ? 'selected' : ''}`}
            onClick={() => onChange(o.id)}>
              <div className="check">{sel && <Check />}</div>
              <div className="gender-illust"><o.Figure active={sel} /></div>
              <div className="gender-name">{o.label}</div>
            </div>);

        })}
      </div>
      <div style={{ padding: '20px 24px 0', textAlign: 'center' }}>
        <GhostButton onClick={() => onChange('other')}>
          Belirtmek istemiyorum
        </GhostButton>
      </div>
      <div className="bottom-actions">
        <PrimaryButton onClick={onNext} disabled={!value}>Devam Et</PrimaryButton>
      </div>
    </div>);

}

// ─────────────────────────────────────────────────────────────
// 4. AGE / HEIGHT / WEIGHT
// ─────────────────────────────────────────────────────────────
function NumberRow({ label, unit, value, onChange, min, max, step = 1 }) {
  const inc = () => onChange(Math.min(max, value + step));
  const dec = () => onChange(Math.max(min, value - step));
  return (
    <div className="input-row">
      <div className="label">{label}</div>
      <div className="value-edit">
        <div className="stepper">
          <button onClick={dec} aria-label="azalt">−</button>
        </div>
        <input
          type="number"
          value={value}
          min={min} max={max} step={step}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!Number.isNaN(v)) onChange(Math.max(min, Math.min(max, v)));
          }} />
        
        <span className="unit">{unit}</span>
        <div className="stepper">
          <button onClick={inc} aria-label="arttır">+</button>
        </div>
      </div>
    </div>);

}

function BodyScreen({ age, height, weight, onChange, onNext, onBack }) {
  return (
    <div className="screen slide-enter">
      <TopBar step={3} total={5} />
      <ProgressDots step={3} total={5} />
      <div className="body-pad" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <Display>
          Seni biraz <span className="accent">tanıyalım</span><span className="period">.</span>
        </Display>
        <Subhead>Günlük kalori ve makro hedeflerini bu bilgilere göre belirleyeceğiz.</Subhead>
      </div>
      <div className="input-stack">
        <NumberRow
          label="Yaş" unit="yıl"
          value={age} min={13} max={90}
          onChange={(v) => onChange({ age: v })} />
        
        <NumberRow
          label="Boy" unit="cm"
          value={height} min={120} max={220}
          onChange={(v) => onChange({ height: v })} />
        
        <NumberRow
          label="Kilo" unit="kg"
          value={weight} min={30} max={200}
          onChange={(v) => onChange({ weight: v })} />
        
      </div>
      <div className="bottom-actions">
        <PrimaryButton onClick={onNext}>Devam Et</PrimaryButton>
      </div>
    </div>);

}

// ─────────────────────────────────────────────────────────────
// 5. ACTIVITY
// ─────────────────────────────────────────────────────────────
const ACTIVITIES = [
{ id: 'sedentary', title: 'Hareketsiz', desc: 'Çoğunlukla oturarak çalışıyorum', Icon: IconSitting },
{ id: 'light', title: 'Az aktif', desc: 'Haftada 1–2 gün hafif egzersiz', Icon: IconWalking },
{ id: 'moderate', title: 'Orta aktif', desc: 'Haftada 3–5 gün düzenli egzersiz', Icon: IconRunning },
{ id: 'very', title: 'Çok aktif', desc: 'Neredeyse her gün yoğun antrenman', Icon: IconAthlete }];


function ActivityScreen({ value, onChange, onNext, onBack }) {
  return (
    <div className="screen slide-enter">
      <TopBar step={4} total={5} />
      <ProgressDots step={4} total={5} />
      <div className="body-pad" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <Display>
          Günlük <span className="accent">tempon</span><span className="period">?</span>
        </Display>
        <Subhead>Kalori ihtiyacını doğru hesaplamamız için aktivite seviyeni seç.</Subhead>
      </div>
      <div className="activity-stack">
        {ACTIVITIES.map((a) => {
          const sel = value === a.id;
          return (
            <div key={a.id}
            className={`card activity-row ${sel ? 'selected' : ''}`}
            onClick={() => onChange(a.id)}>
              <div className="a-icon"><a.Icon /></div>
              <div className="a-text">
                <div className="a-title">{a.title}</div>
                <div className="a-desc">{a.desc}</div>
              </div>
              <div className="check">{sel && <Check />}</div>
            </div>);

        })}
      </div>
      <div className="bottom-actions">
        <PrimaryButton onClick={onNext} disabled={!value}>Planımı Oluştur</PrimaryButton>
      </div>
    </div>);

}

// ─────────────────────────────────────────────────────────────
// 6. CONFIGURING (fake 7-8s)
// ─────────────────────────────────────────────────────────────
const CONFIG_TASKS = [
'Profilin oluşturuluyor',
'Günlük kalori hedefin hesaplanıyor',
'Makro besin dengen ayarlanıyor',
'Su ve adım hedeflerin belirleniyor',
'Kişisel planın hazırlanıyor'];


const CONFIG_TAGS = [
'Yağ yakımı planı',
'Yüksek protein',
'Akıllı öğün planı',
'Su hedefi',
'NutivoAI',
'İlerleme grafikleri',
'Akıllı tarifler'];


function ConfiguringScreen({ data, onDone, durationMs = 7500 }) {
  const [progress, setProgress] = useState(0);
  const [taskIdx, setTaskIdx] = useState(0);
  const [tagCount, setTagCount] = useState(0);

  const TOTAL_MS = durationMs;
  const startRef = useRef(null);

  useEffect(() => {
    startRef.current = performance.now();
    let raf;
    const tick = (t) => {
      const elapsed = t - startRef.current;
      const p = Math.min(1, elapsed / TOTAL_MS);
      setProgress(p);
      const idx = Math.min(CONFIG_TASKS.length - 1, Math.floor(p * CONFIG_TASKS.length));
      setTaskIdx(idx);
      const tags = Math.min(CONFIG_TAGS.length, Math.floor(p * (CONFIG_TAGS.length + 1)));
      setTagCount(tags);
      if (p < 1) raf = requestAnimationFrame(tick);else
      setTimeout(onDone, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pct = Math.round(progress * 100);

  return (
    <div className="screen fade-enter">
      <TopBar step={5} total={5} />
      <ProgressDots step={5} total={5} />
      <div className="body-pad" style={{ paddingTop: 12, paddingBottom: 20 }}>
        <Display style={{ fontSize: 34 }}>
          Planın <span className="accent">hazırlanıyor</span><span className="period">.</span>
        </Display>
        <Subhead>
          Verdiğin bilgilerle sana özel beslenme planını oluşturuyoruz. Bu birkaç saniye sürer.
        </Subhead>
      </div>

      <div className="loader-card">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline'
        }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 14,
            color: 'var(--nutivo-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>İlerleme</span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 22,
            color: 'var(--nutivo-ink)',
            fontVariantNumeric: 'tabular-nums'
          }}>%{pct}</span>
        </div>
        <div className="loader-track">
          <div className="loader-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="loader-tasks">
          {CONFIG_TASKS.map((t, i) => {
            const state = i < taskIdx ? 'done' : i === taskIdx ? 'active' : '';
            return (
              <div key={i} className={`loader-task ${state}`}>
                <span className="tick">
                  {state === 'done' ?
                  <Check /> :
                  state === 'active' ?
                  <span>
                          <span className="bdot" /><span className="bdot" /><span className="bdot" />
                        </span> :
                  <span style={{
                    width: 6, height: 6, borderRadius: 99,
                    background: 'currentColor', opacity: .4
                  }} />}
                </span>
                <span>{t}</span>
              </div>);

          })}
        </div>
      </div>

      <div style={{ marginTop: 18 }} />
      <div className="tag-rail">
        {CONFIG_TAGS.slice(0, tagCount).map((t, i) =>
        <span key={i} className="tag in">
            <span className="dot"></span>
            {t}
          </span>
        )}
      </div>
    </div>);

}

// ─────────────────────────────────────────────────────────────
// 7. SIGN-UP (name + email + password)
// ─────────────────────────────────────────────────────────────
function SignupScreen({ data, onDone, onBack }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);

  const nameValid = name.trim().length >= 2;
  const emailValid = /.+@.+\..+/.test(email);
  const pwValid = pw.length >= 8;
  const canSubmit = nameValid && emailValid && pwValid;

  // Calorie estimate (Mifflin-St Jeor + activity)
  const tdee = calcTDEE(data);

  return (
    <div className="screen slide-enter">
      <TopBar />
      <div className="body-pad" style={{ paddingTop: 12, paddingBottom: 16 }}>
        <Display style={{ fontSize: 34 }}>
          Planın <span className="accent">hazır</span><span className="period">.</span>
        </Display>
        <Subhead>İlerlemeni kaydetmek için son bir adım kaldı.</Subhead>
      </div>

      {/* preview card showing calculated daily target */}
      <div style={{ padding: '0 24px 18px' }}>
        <div style={{
          background: 'linear-gradient(180deg, #0E5E2E, #1DB954)',
          color: '#fff',
          borderRadius: 20,
          padding: '16px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          boxShadow: '0 12px 28px rgba(14,94,46,0.28)'
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: 'rgba(255,255,255,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0
          }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
            stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: 12, fontWeight: 700,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              opacity: 0.85
            }}>Günlük hedefin</div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800, fontSize: 26,
              letterSpacing: '-0.02em',
              fontVariantNumeric: 'tabular-nums'
            }}>{tdee.toLocaleString('tr-TR')} kcal</div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 13, fontWeight: 700
          }}>
            <Check />
            <span>Hesaplandı</span>
          </div>
        </div>
      </div>

      <div className="body-pad" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="field">
          <label className="field-label" htmlFor="name">Hadi tanışalım</label>
          <input
            id="name"
            className="field-input"
            type="text"
            placeholder="Adın..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="given-name" />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="email">E-posta</label>
          <input
            id="email"
            className="field-input"
            type="email"
            placeholder="ornek@nutivo.app"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email" />
          
        </div>

        <div className="field">
          <label className="field-label" htmlFor="pw">Şifre</label>
          <div style={{ position: 'relative' }}>
            <input
              id="pw"
              className="field-input"
              type={show ? 'text' : 'password'}
              placeholder="En az 8 karakter"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              autoComplete="new-password"
              style={{ paddingRight: 56 }} />
            
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              style={{
                position: 'absolute', right: 8, top: 8, bottom: 8,
                width: 40, border: 0, borderRadius: 12,
                background: 'transparent',
                color: 'var(--nutivo-muted)',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
              aria-label={show ? 'Şifreyi gizle' : 'Şifreyi göster'}>
              
              {show ?
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 3l14 14M8 8c-.5.5-1 1.3-1 2a3 3 0 003 3c.7 0 1.5-.5 2-1M5.5 5.5C3.5 6.8 2 9 2 10c1 2 4 5 8 5 1.4 0 2.7-.4 3.8-1M14.5 14.5C16.5 13.2 18 11 18 10c-1-2-4-5-8-5-.7 0-1.3.1-2 .3"
                stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg> :

              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2 10c1-2 4-5 8-5s7 3 8 5c-1 2-4 5-8 5s-7-3-8-5z"
                stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              }
            </button>
          </div>
          <div className="field-help">
            {pw.length === 0 ?
            'En az 8 karakter, harfler ve rakam karışık olsun.' :
            pwValid ?
            <span style={{ color: 'var(--nutivo-green)', fontWeight: 600 }}>✓ Şifre yeterli</span> :
            <span style={{ color: '#C0653F' }}>Daha güçlü bir şifre seç.</span>}
          </div>
        </div>

        <div className="divider">veya</div>

        <button className="social-btn" type="button">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M17.6 9.2c0-.6 0-1.2-.2-1.7H9v3.3h4.8c-.2 1.1-.8 2-1.8 2.6v2.2h2.8c1.7-1.5 2.8-3.8 2.8-6.4z" fill="#4285F4" />
            <path d="M9 18c2.4 0 4.5-.8 6-2.2l-2.8-2.2c-.8.5-1.8.9-3.2.9-2.4 0-4.5-1.6-5.2-3.8H1v2.3C2.5 15.9 5.5 18 9 18z" fill="#34A853" />
            <path d="M3.8 10.7c-.2-.6-.3-1.2-.3-1.7s.1-1.2.3-1.7V5H1c-.6 1.2-1 2.6-1 4s.4 2.8 1 4l2.8-2.3z" fill="#FBBC05" />
            <path d="M9 3.6c1.3 0 2.5.5 3.5 1.4l2.5-2.5C13.5.9 11.4 0 9 0 5.5 0 2.5 2.1 1 5l2.8 2.3C4.5 5.2 6.6 3.6 9 3.6z" fill="#EA4335" />
          </svg>
          Google ile devam et
        </button>
        <button className="social-btn" type="button">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="#0F2E1F">
            <path d="M14.7 9.6c0-2 1.6-3 1.7-3-1-1.4-2.4-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.7 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.6-.4 6.4 1 8.5.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.5-1-2.6-3.6zm-2-6.6c.6-.7 1-1.7.9-2.6-.9 0-1.9.6-2.6 1.3-.6.6-1.1 1.6-1 2.5 1 .1 2-.5 2.7-1.2z" />
          </svg>
          Apple ile devam et
        </button>

        <p className="terms" style={{ marginTop: 4 }}>
          Hesap oluşturarak <a href="#">Kullanım Şartları</a> ve <a href="#">Gizlilik Politikası</a>'nı kabul edersin.
        </p>
      </div>

      <div className="bottom-actions">
        <PrimaryButton onClick={onDone} disabled={!canSubmit}>
          Hesap Oluştur
        </PrimaryButton>
      </div>
    </div>);

}

// ─────────────────────────────────────────────────────────────
// SUCCESS (post-signup confirmation)
// ─────────────────────────────────────────────────────────────
function SuccessScreen({ onRestart }) {
  return (
    <div className="screen" style={{
      background: 'linear-gradient(180deg, #0E5E2E 0%, #0F2E1F 100%)',
      color: '#fff'
    }}>
      <div className="top-bar">
        <img src="assets/nutivo-logo-white.png" alt="Nutivo" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))', height: "22px", width: "77.8672px" }} />
        <span />
      </div>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
        textAlign: 'center'
      }}>
        <div style={{
          width: 96, height: 96, borderRadius: '50%',
          background: 'rgba(255,255,255,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 24,
          animation: 'pulse 2s infinite'
        }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" fill="#1DB954" />
            <path d="M14 24l7 7 13-15"
            stroke="#fff" strokeWidth="3"
            strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="display" style={{
          color: '#fff', fontSize: 36, marginBottom: 8
        }}>
          Hoş geldin<span style={{ color: '#6FD68B' }}>.</span>
        </h1>
        <p style={{
          color: 'rgba(255,255,255,0.75)',
          fontSize: 16, lineHeight: 1.5, maxWidth: 280
        }}>
          Hesabın oluşturuldu. Şimdi ilk öğününü ekleyerek başlayalım.
        </p>
      </div>
      <div className="bottom-actions" style={{ background: 'transparent' }}>
        <PrimaryButton onClick={onRestart}>Uygulamaya Git</PrimaryButton>
      </div>
    </div>);

}

// ─── helpers ────────────────────────────────────────────────
function calcTDEE({ age, height, weight, gender, activity, goal }) {
  // Mifflin-St Jeor
  const bmrMale = 10 * weight + 6.25 * height - 5 * age + 5;
  const bmrFemale = 10 * weight + 6.25 * height - 5 * age - 161;
  const bmr = gender === 'female' ? bmrFemale : bmrMale;
  const factor = {
    sedentary: 1.2, light: 1.375, moderate: 1.55, very: 1.725
  }[activity] || 1.4;
  let tdee = bmr * factor;
  if (goal === 'lose') tdee -= 400;
  if (goal === 'gain') tdee += 400;
  if (goal === 'muscle') tdee += 250;
  return Math.round(tdee / 10) * 10;
}

Object.assign(window, {
  WelcomeScreen, GoalScreen, GenderScreen, BodyScreen,
  ActivityScreen, ConfiguringScreen, SignupScreen, SuccessScreen,
  calcTDEE
});
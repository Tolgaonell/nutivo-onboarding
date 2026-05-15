// app.jsx — main onboarding state machine + Tweaks

const { useState, useMemo, useCallback } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#1DB954",
  "welcomeStyle": "leaf",
  "headlineStyle": "twoLine",
  "showDots": true,
  "configSeconds": 7.5
}/*EDITMODE-END*/;

const STEPS = [
  'welcome', 'goal', 'gender', 'body', 'activity',
  'config', 'signup', 'success'
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [stepIdx, setStepIdx] = useState(0);
  const [data, setData] = useState({
    goal: null,
    gender: null,
    age: 28,
    height: 170,
    weight: 70,
    activity: null,
  });

  const step = STEPS[stepIdx];
  const next = useCallback(() => setStepIdx(i => Math.min(STEPS.length - 1, i + 1)), []);
  const back = useCallback(() => setStepIdx(i => Math.max(0, i - 1)), []);
  const restart = useCallback(() => {
    setStepIdx(0);
    setData({
      goal: null, gender: null,
      age: 28, height: 170, weight: 70,
      activity: null,
    });
  }, []);

  const update = useCallback((patch) => setData(d => ({ ...d, ...patch })), []);

  // Apply tweakable accent color via CSS custom property
  React.useEffect(() => {
    document.documentElement.style.setProperty('--nutivo-green', t.accentColor);
    document.documentElement.dataset.dots = t.showDots ? 'on' : 'off';
  }, [t.accentColor, t.showDots]);

  let screen;
  switch (step) {
    case 'welcome':
      screen = <WelcomeScreen onNext={next} onLogin={() => setStepIdx(STEPS.indexOf('signup'))} />;
      break;
    case 'goal':
      screen = (
        <GoalScreen
          value={data.goal}
          onChange={(v) => update({ goal: v })}
          onNext={next} onBack={back}
        />
      );
      break;
    case 'gender':
      screen = (
        <GenderScreen
          value={data.gender}
          onChange={(v) => update({ gender: v })}
          onNext={next} onBack={back}
        />
      );
      break;
    case 'body':
      screen = (
        <BodyScreen
          age={data.age}
          height={data.height}
          weight={data.weight}
          onChange={update}
          onNext={next} onBack={back}
        />
      );
      break;
    case 'activity':
      screen = (
        <ActivityScreen
          value={data.activity}
          onChange={(v) => update({ activity: v })}
          onNext={next} onBack={back}
        />
      );
      break;
    case 'config':
      screen = (
        <ConfiguringScreen
          data={data}
          onDone={next}
          durationMs={t.configSeconds * 1000}
        />
      );
      break;
    case 'signup':
      screen = (
        <SignupScreen
          data={data}
          onDone={next}
          onBack={back}
        />
      );
      break;
    case 'success':
      screen = <SuccessScreen onRestart={restart} />;
      break;
    default:
      screen = null;
  }

  // Step nav rail outside the phone
  const visibleStep = ['goal','gender','body','activity','config'].indexOf(step);

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap: 24,
    }}>
      {/* External step pill (helps reviewers see where we are) */}
      <StepHopper step={step} setStep={(s) => setStepIdx(STEPS.indexOf(s))} />

      <IOSDevice width={402} height={874}>
        <div key={step} style={{ position: 'relative', height: '100%' }}>
          {screen}
        </div>
      </IOSDevice>

      <TweaksPanel>
        <TweakSection label="Marka" />
        <TweakColor
          label="Vurgu rengi"
          value={t.accentColor}
          options={['#1DB954', '#0E5E2E', '#22C58B', '#0EA5E9', '#F59E0B']}
          onChange={(v) => setTweak('accentColor', v)}
        />

        <TweakSection label="Akış" />
        <TweakSelect
          label="Adım"
          value={step}
          options={STEPS.map(s => ({ value: s, label: stepLabel(s) }))}
          onChange={(v) => setStepIdx(STEPS.indexOf(v))}
        />
        <TweakSlider
          label="Yapılandırma süresi"
          value={t.configSeconds}
          min={3} max={15} step={0.5} unit="sn"
          onChange={(v) => setTweak('configSeconds', v)}
        />
        <TweakToggle
          label="İlerleme noktaları"
          value={t.showDots}
          onChange={(v) => setTweak('showDots', v)}
        />

        <TweakSection label="Test" />
        <TweakButton onClick={restart}>Akışı sıfırla</TweakButton>
      </TweaksPanel>
    </div>
  );
}

function stepLabel(s) {
  return ({
    welcome: '1 · Karşılama',
    goal: '2 · Hedef',
    gender: '3 · Cinsiyet',
    body: '4 · Yaş/Boy/Kilo',
    activity: '5 · Aktivite',
    config: '6 · Yapılandırma',
    signup: '7 · Kayıt',
    success: '✓ Tamamlandı',
  })[s] || s;
}

// External step hopper (sits above the phone, NOT part of the screen)
function StepHopper({ step, setStep }) {
  const items = [
    ['welcome',  'Karşılama'],
    ['goal',     'Hedef'],
    ['gender',   'Cinsiyet'],
    ['body',     'Ölçüler'],
    ['activity', 'Aktivite'],
    ['config',   'Plan'],
    ['signup',   'Kayıt'],
    ['success',  'Bitti'],
  ];
  return (
    <div style={{
      display: 'flex', gap: 4, padding: 4,
      background: 'rgba(255,255,255,0.7)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: 999,
      border: '1px solid rgba(15,46,31,0.06)',
      boxShadow: '0 6px 20px rgba(14,94,46,0.08)',
      maxWidth: '100%',
      overflow: 'auto',
    }}>
      {items.map(([s, label]) => {
        const active = step === s;
        return (
          <button
            key={s}
            onClick={() => setStep(s)}
            style={{
              appearance: 'none', border: 0,
              padding: '8px 14px', borderRadius: 999,
              fontFamily: 'var(--font-display)',
              fontSize: 13, fontWeight: 700,
              color: active ? '#fff' : 'var(--nutivo-muted)',
              background: active ? 'var(--nutivo-green)' : 'transparent',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background .15s ease, color .15s ease',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

window.App = App;
ReactDOM.createRoot(document.getElementById('root')).render(<App />);

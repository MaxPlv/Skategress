import { useMemo, useState } from 'react';
import { OBSTACLES } from '../data/obstacles';
import { TRICK_BY_ID } from '../data/tricks';
import { categoryLabel, getLang, L, setLang, t } from '../i18n';
import { archaeologyVariants, makeKey, trickName } from '../domain/variants';
import type { ArchaeologyChoice } from '../domain/mastery';
import { CATEGORIES, OBSTACLE_TYPES, type Category, type ObstacleType } from '../domain/types';
import { newObstacle, newPark } from '../park';
import { useStore } from '../store';
import { Segmented } from '../ui';

export function Onboarding() {
  const profile = useStore((s) => s.profile);
  const setProfile = useStore((s) => s.setProfile);
  const completeOnboarding = useStore((s) => s.completeOnboarding);
  const [step, setStep] = useState(0);
  const [returning, setReturning] = useState<boolean>(profile.pastYear !== undefined);
  const [year, setYear] = useState<number>(profile.pastYear ?? 2007);
  const [choices, setChoices] = useState<Record<string, ArchaeologyChoice>>({});
  const [parkName, setParkName] = useState('');
  const [city, setCity] = useState('');
  const [counts, setCounts] = useState<Partial<Record<ObstacleType, number>>>({});

  const groups = useMemo(() => {
    const byCat = new Map<Category, ReturnType<typeof archaeologyVariants>>();
    for (const v of archaeologyVariants()) {
      const cat = TRICK_BY_ID[v.trickId]?.category;
      if (!cat) continue;
      if (!byCat.has(cat)) byCat.set(cat, []);
      byCat.get(cat)!.push(v);
    }
    return CATEGORIES.filter((c) => byCat.has(c)).map((c) => ({ cat: c, items: byCat.get(c)! }));
  }, []);

  const marked = Object.values(choices).filter((c) => c !== 'never').length;

  function finish() {
    setProfile({ pastYear: returning ? year : undefined });
    let park = undefined;
    const total = Object.values(counts).reduce((a, b) => a + (b ?? 0), 0);
    if (parkName.trim() || total) {
      park = newPark(parkName.trim() || (getLang() === 'ru' ? 'Мой парк' : 'My park'), city.trim() || undefined);
      for (const type of OBSTACLE_TYPES) {
        for (let i = 0; i < (counts[type] ?? 0); i++) park.obstacles.push(newObstacle(park, type));
      }
    }
    completeOnboarding(choices, park);
    window.location.hash = '/today';
  }

  const options: { value: ArchaeologyChoice; label: string }[] = [
    { value: 'now', label: t('obArchNow') },
    { value: 'sometimes', label: t('obArchSometimes') },
    ...(returning ? [{ value: 'past' as ArchaeologyChoice, label: t('obArchPast') }] : []),
    { value: 'never', label: t('obArchNever') },
  ];

  return (
    <div className="onboarding">
      {step === 0 && (
        <section className="ob-step ob-welcome">
          <div className="logo-big">SKATE<span>GRESS</span></div>
          <h1>{t('obWelcomeTitle')}</h1>
          <p className="lead">{t('obWelcomeText')}</p>
          <label className="field-label">{t('obLang')}</label>
          <Segmented
            value={profile.lang}
            options={[
              { value: 'en', label: 'English' },
              { value: 'ru', label: 'Русский' },
            ]}
            onChange={(lang) => {
              setLang(lang);
              setProfile({ lang });
            }}
          />
          <button className="btn primary big" onClick={() => setStep(1)}>
            {t('obStart')}
          </button>
        </section>
      )}

      {step === 1 && (
        <section className="ob-step">
          <h2>{t('obFooting')}</h2>
          <div className="choice-cards">
            {(['regular', 'goofy'] as const).map((f) => (
              <button key={f} className={'choice-card' + (profile.footing === f ? ' on' : '')} onClick={() => setProfile({ footing: f })}>
                <strong>{f === 'regular' ? t('obRegular') : t('obGoofy')}</strong>
                <span>{f === 'regular' ? t('obRegularHint') : t('obGoofyHint')}</span>
              </button>
            ))}
          </div>
          <h2>{t('obPast')}</h2>
          <div className="choice-cards">
            <button className={'choice-card' + (returning ? ' on' : '')} onClick={() => setReturning(true)}>
              <strong>{t('obPastYes')}</strong>
            </button>
            <button className={'choice-card' + (!returning ? ' on' : '')} onClick={() => setReturning(false)}>
              <strong>{t('obPastNo')}</strong>
            </button>
          </div>
          {returning && (
            <label className="field">
              <span className="field-label">{t('obPastYear')}</span>
              <input type="number" inputMode="numeric" min={1970} max={new Date().getFullYear()} value={year} onChange={(e) => setYear(Number(e.target.value))} />
            </label>
          )}
          <div className="ob-nav">
            <button className="btn ghost" onClick={() => setStep(0)}>
              {t('obBack')}
            </button>
            <button className="btn primary" onClick={() => setStep(2)}>
              {t('obNext')}
            </button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="ob-step">
          <h2>{t('obArchTitle')}</h2>
          <p className="muted">{t('obArchText')}</p>
          {groups.map((g) => (
            <div key={g.cat} className="arch-group">
              <h3>{categoryLabel(g.cat)}</h3>
              {g.items.map((v) => {
                const key = makeKey(v);
                const trick = TRICK_BY_ID[v.trickId];
                return (
                  <div key={key} className="arch-row">
                    <div className="arch-name">
                      <strong>{trickName(v, getLang())}</strong>
                      {v.stance === 'regular' && <span className="muted small">{L(trick.summary)}</span>}
                    </div>
                    <Segmented small value={choices[key] ?? 'never'} options={options} onChange={(c) => setChoices((s) => ({ ...s, [key]: c }))} />
                  </div>
                );
              })}
            </div>
          ))}
          <div className="ob-nav sticky">
            <button className="btn ghost" onClick={() => setStep(1)}>
              {t('obBack')}
            </button>
            <span className="muted small">{t('obArchCount', { n: marked })}</span>
            <button className="btn primary" onClick={() => setStep(3)}>
              {t('obNext')}
            </button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="ob-step">
          <h2>{t('obParkTitle')}</h2>
          <p className="muted">{t('obParkText')}</p>
          <label className="field">
            <span className="field-label">{t('obParkName')}</span>
            <input value={parkName} onChange={(e) => setParkName(e.target.value)} placeholder="Skatepark" />
          </label>
          <label className="field">
            <span className="field-label">{t('obParkCity')}</span>
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Valencia" />
          </label>
          <div className="type-counters">
            {OBSTACLE_TYPES.filter((ty) => OBSTACLES[ty].placeable).map((ty) => (
              <div key={ty} className="type-counter">
                <span className="swatch" style={{ background: OBSTACLES[ty].color }} />
                <span className="grow">{L(OBSTACLES[ty].label)}</span>
                <button className="btn icon" aria-label="-" onClick={() => setCounts((c) => ({ ...c, [ty]: Math.max(0, (c[ty] ?? 0) - 1) }))}>
                  −
                </button>
                <span className="count">{counts[ty] ?? 0}</span>
                <button className="btn icon" aria-label="+" onClick={() => setCounts((c) => ({ ...c, [ty]: (c[ty] ?? 0) + 1 }))}>
                  +
                </button>
              </div>
            ))}
          </div>
          <div className="ob-nav">
            <button className="btn ghost" onClick={() => setStep(2)}>
              {t('obBack')}
            </button>
            <button className="btn primary" onClick={finish}>
              {t('obDone')}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

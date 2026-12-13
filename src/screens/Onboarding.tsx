import { useMemo, useState } from 'react';
import { OBSTACLES, sizeText } from '../data/obstacles';
import { TRICK_BY_ID } from '../data/tricks';
import { categoryLabel, getLang, L, setLang, t } from '../i18n';
import { archaeologyVariants, makeKey, trickName } from '../domain/variants';
import type { ArchaeologyChoice } from '../domain/mastery';
import { CATEGORIES, type Category, type Experience, type ObstacleType } from '../domain/types';
import { newObstacle, newPark } from '../park';
import { useStore } from '../store';
import { Segmented } from '../ui';
import { ObstaclePicker } from '../Catalog';

/** Older saves only had pastYear: a year means the rider came back. */
export function experienceOf(p: { experience?: Experience; pastYear?: number }): Experience {
  return p.experience ?? (p.pastYear ? 'returned' : 'steady');
}

/** The three ways to answer "your skating so far", with the years for a comeback. */
export function ExperienceFields({
  experience,
  pastYear,
  returnYear,
  onChange,
}: {
  experience: Experience;
  pastYear: number;
  returnYear: number;
  onChange: (patch: { experience?: Experience; pastYear?: number; returnYear?: number }) => void;
}) {
  const thisYear = new Date().getFullYear();
  const options: { value: Experience; title: string; hint: string }[] = [
    { value: 'new', title: t('obExpNew'), hint: t('obExpNewHint') },
    { value: 'steady', title: t('obExpSteady'), hint: t('obExpSteadyHint') },
    { value: 'returned', title: t('obExpReturned'), hint: t('obExpReturnedHint') },
  ];
  return (
    <>
      <div className="choice-cards stack">
        {options.map((o) => (
          <button key={o.value} className={'choice-card' + (experience === o.value ? ' on' : '')} onClick={() => onChange({ experience: o.value })}>
            <strong>{o.title}</strong>
            <span>{o.hint}</span>
          </button>
        ))}
      </div>
      {experience === 'returned' && (
        <div className="row gap year-row">
          <label className="field grow">
            <span className="field-label">{t('obPastYear')}</span>
            <input type="number" inputMode="numeric" min={1970} max={thisYear} value={pastYear} onChange={(e) => onChange({ pastYear: Number(e.target.value) })} />
          </label>
          <label className="field grow">
            <span className="field-label">{t('obReturnYear')}</span>
            <input type="number" inputMode="numeric" min={1970} max={thisYear} value={returnYear} onChange={(e) => onChange({ returnYear: Number(e.target.value) })} />
          </label>
        </div>
      )}
    </>
  );
}

export function Onboarding() {
  const profile = useStore((s) => s.profile);
  const setProfile = useStore((s) => s.setProfile);
  const completeOnboarding = useStore((s) => s.completeOnboarding);
  const [step, setStep] = useState(0);
  const [experience, setExperience] = useState<Experience>(profile.experience ?? 'steady');
  const [year, setYear] = useState<number>(profile.pastYear ?? 2007);
  const [returnYear, setReturnYear] = useState<number>(profile.returnYear ?? 2020);
  const returning = experience === 'returned';
  const [choices, setChoices] = useState<Record<string, ArchaeologyChoice>>({});
  const [parkName, setParkName] = useState('');
  const [city, setCity] = useState('');
  const [added, setAdded] = useState<{ type: ObstacleType; size?: number }[]>([]);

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
    setProfile({ experience, pastYear: returning ? year : undefined, returnYear: returning ? returnYear : undefined });
    let park = undefined;
    if (parkName.trim() || added.length) {
      park = newPark(parkName.trim() || (getLang() === 'ru' ? 'Мой парк' : 'My park'), city.trim() || undefined);
      for (const a of added) park.obstacles.push(newObstacle(park, a.type, a.size));
    }
    completeOnboarding(choices, park);
    window.location.hash = '/today';
  }

  const options: { value: ArchaeologyChoice; label: string }[] = [
    { value: 'now', label: t('obArchNow') },
    { value: 'sometimes', label: t('obArchSometimes') },
    ...(experience !== 'new' ? [{ value: 'past' as ArchaeologyChoice, label: t('obArchPast') }] : []),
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
          <h2>{t('obExp')}</h2>
          <ExperienceFields
            experience={experience}
            pastYear={year}
            returnYear={returnYear}
            onChange={(p) => {
              if (p.experience) setExperience(p.experience);
              if (p.pastYear !== undefined) setYear(p.pastYear);
              if (p.returnYear !== undefined) setReturnYear(p.returnYear);
            }}
          />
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
          <ObstaclePicker onAdd={(type, size) => setAdded((a) => [...a, { type, size }])} />
          {added.length > 0 && (
            <>
              <h3>{t('obParkAdded')}</h3>
              <ul className="chips">
                {added.map((a, i) => (
                  <li key={i} onClick={() => setAdded((list) => list.filter((_, j) => j !== i))}>
                    <span className="swatch" style={{ background: OBSTACLES[a.type].color }} /> {L(OBSTACLES[a.type].label)}
                    {a.size !== undefined && ` · ${sizeText(a.type, a.size, getLang())}`} ✕
                  </li>
                ))}
              </ul>
            </>
          )}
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

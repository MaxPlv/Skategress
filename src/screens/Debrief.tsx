import { useEffect, useMemo, useState } from 'react';
import { ACHIEVEMENTS } from '../domain/achievements';
import { applySession } from '../domain/mastery';
import type { Debrief as DebriefData } from '../domain/types';
import { L, levelLabel, t } from '../i18n';
import { variantLabel } from '../describe';
import { shareCard } from '../lib';
import { useStore, type FinishResult } from '../store';
import { go, Segmented } from '../ui';

export function Debrief() {
  const session = useStore((s) => s.activeSession);
  const progress = useStore((s) => s.progress);
  const profile = useStore((s) => s.profile);
  const finishSession = useStore((s) => s.finishSession);
  const [form, setForm] = useState<DebriefData>({ clicked: '', blocked: '', note: '', body: 'good' });
  const [result, setResult] = useState<FinishResult | undefined>();

  const preview = useMemo(() => (session ? applySession(progress, session, Date.now()) : undefined), [session, progress]);
  const missing = !result && (!session || !preview);
  useEffect(() => {
    if (missing) go('today');
  }, [missing]);

  if (result) return <Saved result={result} pastYear={profile.pastYear} />;
  if (!session || !preview) return null;

  const realStats = Object.entries(session.stats).filter(([id]) => !id.startsWith('line:'));
  const attempts = realStats.reduce((n, [, s]) => n + s.attempts, 0);
  const landed = realStats.reduce((n, [, s]) => n + s.landed, 0);
  const minutes = Math.round((Date.now() - session.startedAt) / 60000);

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>{t('debTitle')}</h1>
      </header>
      <div className="stat-row">
        <div className="stat">
          <span className="big-num">{minutes}</span>
          <span className="muted small">{t('debMinutes')}</span>
        </div>
        <div className="stat">
          <span className="big-num">{attempts}</span>
          <span className="muted small">{t('debAttempts')}</span>
        </div>
        <div className="stat">
          <span className="big-num accent">{landed}</span>
          <span className="muted small">{t('debLanded')}</span>
        </div>
      </div>

      {preview.revivals.length > 0 && (
        <div className="card highlight">
          <h3>⚡ {t('debRevived')}</h3>
          <ul className="chips">
            {preview.revivals.map((k) => (
              <li key={k}>{variantLabel(k)}</li>
            ))}
          </ul>
        </div>
      )}
      {preview.firstLandings.length > 0 && (
        <div className="card highlight">
          <h3>✨ {t('debFirst')}</h3>
          <ul className="chips">
            {preview.firstLandings.map((k) => (
              <li key={k}>{variantLabel(k)}</li>
            ))}
          </ul>
        </div>
      )}
      {preview.levelChanges.filter((c) => c.to >= 3 || c.to < c.from).length > 0 && (
        <div className="card">
          <h3>{t('debLevelUps')}</h3>
          <ul className="plain">
            {preview.levelChanges
              .filter((c) => c.to >= 3 || c.to < c.from)
              .map((c) => (
                <li key={c.key}>
                  {variantLabel(c.key)}: <span className="muted">{levelLabel(c.from)}</span> → <strong>{levelLabel(c.to)}</strong>
                </li>
              ))}
          </ul>
        </div>
      )}

      <div className="card">
        <label className="field">
          <span className="field-label">{t('debClicked')}</span>
          <textarea rows={2} value={form.clicked} onChange={(e) => setForm({ ...form, clicked: e.target.value })} />
        </label>
        <label className="field">
          <span className="field-label">{t('debBlocked')}</span>
          <textarea rows={2} value={form.blocked} onChange={(e) => setForm({ ...form, blocked: e.target.value })} />
        </label>
        <label className="field">
          <span className="field-label">{t('debNote')}</span>
          <textarea rows={3} placeholder={t('debNotePh')} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        </label>
        <span className="field-label">{t('debBody')}</span>
        <Segmented
          value={form.body}
          options={[
            { value: 'good', label: t('debBodyGood') },
            { value: 'sore', label: t('debBodySore') },
            { value: 'hurt', label: t('debBodyHurt') },
          ]}
          onChange={(body) => setForm({ ...form, body })}
        />
      </div>

      <div className="sticky-actions">
        <button className="btn ghost" onClick={() => go('session')}>
          ‹ {t('obBack')}
        </button>
        <button
          className="btn primary big"
          onClick={() => {
            const r = finishSession(form);
            if (r) {
              localStorage.removeItem(`skategress-pos-${r.session.id}`);
              setResult(r);
              window.scrollTo(0, 0);
            }
          }}
        >
          {t('debSave')}
        </button>
      </div>
    </div>
  );
}

function Saved({ result, pastYear }: { result: FinishResult; pastYear?: number }) {
  const achievements = ACHIEVEMENTS.filter((a) => result.newAchievements.includes(a.id));
  const moments = [
    ...result.session.revivals.map((k) => ({ key: k, headline: pastYear ? t('shareCardSince', { trick: variantLabel(k), year: pastYear }) : t('shareCardFirst', { trick: variantLabel(k) }) })),
    ...result.session.firstLandings.map((k) => ({ key: k, headline: t('shareCardFirst', { trick: variantLabel(k) }) })),
  ];
  return (
    <div className="screen">
      <header className="screen-head">
        <h1>🤘</h1>
      </header>
      {achievements.length > 0 && (
        <div className="card highlight">
          <h3>{t('debNewAch')}</h3>
          <ul className="ach-list">
            {achievements.map((a) => (
              <li key={a.id}>
                <span className="ach-icon">{a.icon}</span>
                <div>
                  <strong>{L(a.title)}</strong>
                  <div className="muted small">{L(a.desc)}</div>
                </div>
                <button className="btn small ghost" onClick={() => shareCard({ kicker: t('shareCardAch'), headline: L(a.title), sub: L(a.desc) })}>
                  {t('share')}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {moments.length > 0 && (
        <div className="card">
          <ul className="plain">
            {moments.map((m) => (
              <li key={m.key} className="row between">
                <span>{m.headline}</span>
                <button className="btn small ghost" onClick={() => shareCard({ kicker: new Date().toLocaleDateString(), headline: m.headline })}>
                  {t('share')}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="row gap">
        <button className="btn" onClick={() => go('progress')}>
          {t('navProgress')}
        </button>
        <button className="btn primary" onClick={() => go('today')}>
          {t('navToday')}
        </button>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { blockLabel, feelingLabel, t } from '../i18n';
import { DAY, isDue } from '../domain/mastery';
import { generatePlan, type Plan } from '../domain/planner';
import type { Feeling, PlanBlock } from '../domain/types';
import { obstacleColor, reasonText, variantTitle, whereLabel } from '../describe';
import { useActivePark, useStore } from '../store';
import { go, Segmented } from '../ui';
import { BackupNudge } from './Settings';

const DURATIONS = [60, 90, 120, 150];

export function Today() {
  const progress = useStore((s) => s.progress);
  const sessions = useStore((s) => s.sessions);
  const activeSession = useStore((s) => s.activeSession);
  const projectKey = useStore((s) => s.projectKey);
  const startSession = useStore((s) => s.startSession);
  const park = useActivePark();
  const [minutes, setMinutes] = useState(120);
  const [feeling, setFeeling] = useState<Feeling>('ok');
  const [plan, setPlan] = useState<Plan | undefined>();

  const now = Date.now();
  const lastWithNote = [...sessions].reverse().find((s) => s.debrief?.note?.trim());
  const dueCount = useMemo(() => Object.values(progress).filter((p) => isDue(p, now)).length, [progress, now]);
  const dormantCount = useMemo(() => Object.values(progress).filter((p) => p.dormant).length, [progress]);
  const finishedCount = sessions.filter((s) => s.endedAt).length;

  function makePlan() {
    setPlan(generatePlan(progress, park, { minutes, feeling, now: Date.now(), projectKey, sessionCount: finishedCount }));
  }

  function start() {
    if (!plan) return;
    startSession(plan.blocks, minutes, feeling, plan.projectKey);
    go('session');
  }

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>{t('todayTitle')}</h1>
        <button className="btn icon ghost" aria-label={t('settings')} onClick={() => go('settings')}>
          ⚙︎
        </button>
      </header>

      {activeSession && (
        <button className="card resume" onClick={() => go('session')}>
          <span className="kicker">●</span> {t('todayResume')}
        </button>
      )}

      {lastWithNote && (
        <div className="card note-card">
          <div className="kicker">
            {t('todayLastNote')} ·{' '}
            {Math.floor((now - (lastWithNote.endedAt ?? lastWithNote.startedAt)) / DAY) === 0
              ? t('todayToday')
              : t('todayDaysAgo', { n: Math.floor((now - (lastWithNote.endedAt ?? lastWithNote.startedAt)) / DAY) })}
          </div>
          <p className="note-text">“{lastWithNote.debrief!.note}”</p>
        </div>
      )}

      <BackupNudge />

      <div className="pill-row">
        {projectKey && (
          <button className="pill accent" onClick={() => go('tricks/' + encodeURIComponent(projectKey.split('|')[0]))}>
            🎯 {variantTitle(projectKey)}
          </button>
        )}
        {dueCount > 0 && <span className="pill">↻ {t('todayDue', { n: dueCount })}</span>}
        {dormantCount > 0 && <span className="pill">⏳ {t('todayDormant', { n: dormantCount })}</span>}
      </div>

      {!park && (
        <div className="card">
          <p>{t('todayNoPark')}</p>
          <button className="btn" onClick={() => go('park')}>
            {t('todayAddPark')}
          </button>
        </div>
      )}

      {!activeSession && (
        <div className="card plan-form">
          <h2>{t('todayPlanTitle')}</h2>
          <label className="field-label">{t('todayDuration')}</label>
          <Segmented
            value={minutes}
            options={DURATIONS.map((m) => ({ value: m, label: `${m}` }))}
            onChange={(m) => {
              setMinutes(m);
              setPlan(undefined);
            }}
          />
          <label className="field-label">{t('todayFeeling')}</label>
          <Segmented
            value={feeling}
            options={(['fresh', 'ok', 'tired', 'sore'] as Feeling[]).map((f) => ({ value: f, label: feelingLabel(f) }))}
            onChange={(f) => {
              setFeeling(f);
              setPlan(undefined);
            }}
          />
          {!plan && (
            <button className="btn primary big" onClick={makePlan}>
              {t('todayGenerate')}
            </button>
          )}
        </div>
      )}

      {plan && !activeSession && (
        <>
          <PlanPreview blocks={plan.blocks} />
          <div className="sticky-actions">
            <button className="btn ghost" onClick={makePlan}>
              ↻ {t('todayRegenerate')}
            </button>
            <button className="btn primary big" onClick={start}>
              {t('todayStart')}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function PlanPreview({ blocks }: { blocks: PlanBlock[] }) {
  const park = useActivePark();
  let clock = 0;
  return (
    <ol className="plan">
      {blocks.map((b, i) => {
        const from = clock;
        clock += b.minutes;
        return (
          <li key={i} className={'plan-block ' + b.kind}>
            <div className="plan-block-head">
              <span className="plan-time">
                {from}–{clock}
              </span>
              <strong>{blockLabel(b.kind)}</strong>
              {b.mode && <span className="muted small">{b.mode === 'skate' ? 'S.K.A.T.E.' : t('reason_line')}</span>}
            </div>
            <ul>
              {b.items.slice(0, b.mode === 'skate' ? 5 : undefined).map((it) => (
                <li key={it.id} className="plan-item">
                  <span className="swatch" style={{ background: obstacleColor(it.variantKey) }} />
                  <div>
                    <div className="plan-item-title">
                      {variantTitle(it.variantKey)} <span className="muted">· {whereLabel(it.variantKey, park, it.obstacleId)}</span>
                    </div>
                    {b.kind !== 'game' && <div className="muted small">{reasonText(it)}</div>}
                  </div>
                </li>
              ))}
              {b.mode === 'skate' && b.items.length > 5 && <li className="muted small">+{b.items.length - 5}…</li>}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}

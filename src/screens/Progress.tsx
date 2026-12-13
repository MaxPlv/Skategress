import { OBSTACLES } from '../data/obstacles';
import { ACHIEVEMENTS } from '../domain/achievements';
import { obstacleCollection, quest, radar, RADAR_AXES, totals } from '../domain/stats';
import { categoryLabel, feelingLabel, getLang, L, t } from '../i18n';
import { variantLabel } from '../describe';
import { useMemo } from 'react';
import { useActivePark, useArchived, useStore } from '../store';
import { Bar, Empty, formatDate } from '../ui';

export function Progress() {
  const progress = useStore((s) => s.progress);
  const sessions = useStore((s) => s.sessions);
  const profile = useStore((s) => s.profile);
  const pastSkillCount = useStore((s) => s.pastSkillCount);
  const achievements = useStore((s) => s.achievements);
  const obstacleLog = useStore((s) => s.obstacleLog);
  const park = useActivePark();
  const archivedMap = useArchived();
  const archived = useMemo(() => new Set(Object.keys(archivedMap)), [archivedMap]);
  const now = Date.now();
  const q = quest(progress, profile.pastYear, pastSkillCount, archived);
  const tot = totals(progress, sessions, now);
  const r = radar(progress);
  const finished = sessions.filter((s) => s.endedAt).reverse();

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>{t('progTitle')}</h1>
      </header>

      {q.kind !== 'none' && (
        <div className="card quest">
          <div className="kicker">{q.kind === 'catch-up' ? t('progQuestCatchUpHint') : t('progQuestOvertakeHint')}</div>
          <h2>{q.kind === 'catch-up' ? t('progQuestCatchUp', { year: q.year! }) : t('progQuestOvertake', { year: q.year! })}</h2>
          <Bar value={q.done} total={q.total} />
          <div className="quest-count">
            <span className="big-num">{q.done}</span>
            <span className="muted"> / {q.total}</span>
          </div>
        </div>
      )}

      <div className="stat-grid">
        <Stat n={tot.landed} label={t('progLanded')} />
        <Stat n={tot.consistent} label={t('progConsistent')} />
        <Stat n={tot.newThisMonth} label={t('progMonth')} accent />
        <Stat n={tot.revived} label={t('progRevived')} />
        <Stat n={tot.sessions} label={t('progSessions')} />
        <Stat n={Math.round((tot.minutes / 60) * 10) / 10} label={t('progHours')} />
      </div>

      <section className="card">
        <h3>{t('progSkills')}</h3>
        <Radar values={RADAR_AXES.map((a) => r[a])} labels={RADAR_AXES.map((a) => categoryLabel(a))} />
      </section>

      {park && park.obstacles.length > 0 && (
        <section className="card">
          <h3>
            {t('progCollection')} · {park.name}
          </h3>
          <ul className="plain collection-list">
            {park.obstacles.map((o) => {
              const c = obstacleCollection(o, obstacleLog[o.id], archived);
              return (
                <li key={o.id}>
                  <span className="swatch" style={{ background: OBSTACLES[o.type].color }} />
                  <span className="grow">{o.name}</span>
                  <span className="muted small">
                    {c.done}/{c.total}
                  </span>
                  <div className="collection-bar">
                    <Bar value={c.done} total={c.total} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section>
        <h3>{t('progAchievements')}</h3>
        <ul className="ach-grid">
          {ACHIEVEMENTS.map((a) => {
            const at = achievements[a.id];
            return (
              <li key={a.id} className={at ? 'got' : ''} title={L(a.desc)}>
                <span className="ach-icon">{a.icon}</span>
                <strong>{L(a.title)}</strong>
                <span className="muted small">{at ? formatDate(at, getLang()) : L(a.desc)}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h3>{t('progHistory')}</h3>
        {finished.length === 0 ? (
          <Empty>{t('progNoSessions')}</Empty>
        ) : (
          <ul className="history">
            {finished.map((s) => {
              const st = Object.entries(s.stats).filter(([id]) => !id.startsWith('line:'));
              const attempts = st.reduce((n, [, x]) => n + x.attempts, 0);
              const landed = st.reduce((n, [, x]) => n + x.landed, 0);
              return (
                <li key={s.id} className="card">
                  <div className="row between">
                    <strong>{formatDate(s.startedAt, getLang())}</strong>
                    <span className="muted small">
                      {Math.round(((s.endedAt ?? s.startedAt) - s.startedAt) / 60000)} {t('minutes')} · {feelingLabel(s.feeling)}
                    </span>
                  </div>
                  <div className="muted small">
                    {landed} / {attempts}
                  </div>
                  {(s.firstLandings.length > 0 || s.revivals.length > 0) && (
                    <ul className="chips">
                      {s.revivals.map((k) => (
                        <li key={'r' + k}>⚡ {variantLabel(k)}</li>
                      ))}
                      {s.firstLandings.map((k) => (
                        <li key={'f' + k} className="accent">
                          ✨ {variantLabel(k)}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.debrief?.note && <p className="note-text small">“{s.debrief.note}”</p>}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({ n, label, accent }: { n: number; label: string; accent?: boolean }) {
  return (
    <div className="stat">
      <span className={'big-num' + (accent ? ' accent' : '')}>{n}</span>
      <span className="muted small">{label}</span>
    </div>
  );
}

/** Hexagon radar of skill areas. */
function Radar({ values, labels }: { values: number[]; labels: string[] }) {
  const size = 300;
  const c = size / 2;
  const R = 100;
  const max = Math.max(8, ...values);
  const n = values.length;
  const pt = (i: number, r: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [c + Math.cos(a) * r, c + Math.sin(a) * r];
  };
  const ring = (f: number) =>
    Array.from({ length: n }, (_, i) => pt(i, R * f))
      .map((p) => p.join(','))
      .join(' ');
  const shape = values.map((v, i) => pt(i, R * Math.max(0.04, Math.sqrt(v / max)))).map((p) => p.join(',')).join(' ');
  return (
    <svg className="radar" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={labels.map((l, i) => `${l}: ${values[i]}`).join(', ')}>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon key={f} points={ring(f)} fill="none" stroke="rgba(255,255,255,0.1)" />
      ))}
      {values.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="rgba(255,255,255,0.08)" />;
      })}
      <polygon points={shape} fill="rgba(215,255,58,0.25)" stroke="#d7ff3a" strokeWidth={2} />
      {labels.map((l, i) => {
        const [x, y] = pt(i, R + 26);
        return (
          <text key={l} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={12} fill="#cfcfc7">
            {l}
          </text>
        );
      })}
    </svg>
  );
}

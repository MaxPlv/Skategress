import { useMemo, useState } from 'react';
import { OBSTACLES } from '../data/obstacles';
import { childrenOf, TRICK_BY_ID, TRICKS } from '../data/tricks';
import { freshness } from '../domain/mastery';
import { availableTypes } from '../domain/planner';
import { trickSummary } from '../domain/stats';
import { makeKey, sidesOf, trickName, tutorialUrl, type VariantSpec } from '../domain/variants';
import { CATEGORIES, type Category, type Level, type ObstacleType } from '../domain/types';
import { categoryLabel, getLang, L, levelLabel, t } from '../i18n';
import { variantTitle } from '../describe';
import { useActivePark, useArchived, useStore } from '../store';
import { Empty, go, LevelDot, Segmented, Sheet } from '../ui';
import { CheatSheet, SideGuide } from '../SideGuide';
import type { TrickDef } from '../domain/types';

export function Tricks() {
  const progress = useStore((s) => s.progress);
  const projectKey = useStore((s) => s.projectKey);
  const archived = useArchived();
  const unarchiveTrick = useStore((s) => s.unarchiveTrick);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [cheat, setCheat] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const projectTrick = projectKey?.split('|')[0];

  const matches = useMemo(() => {
    const query = q.trim().toLowerCase();
    return TRICKS.filter((tr) => (cat === 'all' || tr.category === cat) && (!query || tr.name.toLowerCase().includes(query) || L(tr.summary).toLowerCase().includes(query)));
  }, [q, cat]);
  const list = matches.filter((tr) => !archived[tr.id]);
  const inArchive = matches.filter((tr) => archived[tr.id]);

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>{t('tricksTitle')}</h1>
        <button className="btn small" onClick={() => setCheat(true)}>
          FS / BS ?
        </button>
      </header>
      <CheatSheet open={cheat} onClose={() => setCheat(false)} />
      <input className="search" type="search" placeholder={t('tricksSearch')} value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chip-scroll">
        {(['all', ...CATEGORIES] as const).map((c) => (
          <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>
            {c === 'all' ? t('tricksAll') : categoryLabel(c)}
          </button>
        ))}
      </div>
      <ul className="trick-list">
        {list.map((tr) => {
          const s = trickSummary(progress, tr.id);
          return (
            <li key={tr.id}>
              <button onClick={() => go('tricks/' + encodeURIComponent(tr.id))}>
                <LevelDot level={s.best as Level} dormant={s.dormant} />
                <div className="grow">
                  <div className="trick-list-name">
                    {tr.name}
                    {projectTrick === tr.id && <span className="tag accent">🎯</span>}
                    {s.dormant && <span className="tag">{t('trickDormant')}</span>}
                  </div>
                  <div className="muted small">{L(tr.summary)}</div>
                </div>
                {s.landed > 0 && <span className="count-badge">{s.landed}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {!list.length && <Empty>—</Empty>}
      {inArchive.length > 0 && (
        <section className="archive">
          <button className="btn ghost small" onClick={() => setShowArchive(!showArchive)}>
            🗄 {t('archTitle')} · {inArchive.length} {showArchive ? '▾' : '▸'}
          </button>
          {showArchive && (
            <>
              <p className="muted small">{t('archHint')}</p>
              <ul className="trick-list archived">
                {inArchive.map((tr: TrickDef) => (
                  <li key={tr.id}>
                    <div className="archived-row">
                      <button className="grow" onClick={() => go('tricks/' + encodeURIComponent(tr.id))}>
                        <div className="trick-list-name">{tr.name}</div>
                        <div className="muted small">{L(tr.summary)}</div>
                      </button>
                      <button className="btn small" onClick={() => unarchiveTrick(tr.id)}>
                        {t('archRestore')}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </div>
  );
}

export function TrickDetail({ id }: { id: string }) {
  const trick = TRICK_BY_ID[id];
  const progress = useStore((s) => s.progress);
  const projectKey = useStore((s) => s.projectKey);
  const setProject = useStore((s) => s.setProject);
  const setLevel = useStore((s) => s.setLevel);
  const footing = useStore((s) => s.profile.footing);
  const archived = useArchived();
  const archiveTrick = useStore((s) => s.archiveTrick);
  const unarchiveTrick = useStore((s) => s.unarchiveTrick);
  const park = useActivePark();
  const types = availableTypes(park);
  const [obstacle, setObstacle] = useState<ObstacleType>(() => trick?.obstacles.find((o) => types.has(o)) ?? trick?.obstacles[0] ?? 'flat');
  const [cell, setCell] = useState<VariantSpec | undefined>();
  const now = Date.now();

  if (!trick) {
    return (
      <div className="screen">
        <Empty>—</Empty>
      </div>
    );
  }

  const children = childrenOf(trick.id);
  const sides = sidesOf(trick);
  const cellKey = cell ? makeKey(cell) : undefined;

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn ghost small" onClick={() => history.back()}>
          ‹
        </button>
        <h1 className="grow">{trick.name}</h1>
      </header>
      <p className="lead">{L(trick.summary)}</p>
      {archived[trick.id] && (
        <div className="card archive-banner">
          <span>🗄 {t('archBanner')}</span>
          <button className="btn small" onClick={() => unarchiveTrick(trick.id)}>
            {t('archRestore')}
          </button>
        </div>
      )}
      <div className="meta-row">
        <span className="tag">{categoryLabel(trick.category)}</span>
        <span className="tag">
          {t('trickDifficulty')}: {'●'.repeat(Math.round(trick.difficulty / 2))}
          <span className="muted">{'●'.repeat(5 - Math.round(trick.difficulty / 2))}</span>
        </span>
        <span className="tag">
          {t('trickRisk')}: {'!'.repeat(trick.risk)}
        </span>
      </div>

      <section className="card">
        <h3>{t('trickVariants')}</h3>
        <div className="chip-scroll">
          {trick.obstacles.map((o) => (
            <button key={o} className={'chip' + (obstacle === o ? ' on' : '') + (types.has(o) ? '' : ' faded')} onClick={() => setObstacle(o)}>
              <span className="swatch" style={{ background: OBSTACLES[o].color }} />
              {L(OBSTACLES[o].label)}
            </button>
          ))}
        </div>
        <table className="matrix">
          <thead>
            <tr>
              <th />
              {sides.map((s) => (
                <th key={s ?? '-'}>{s ? s.toUpperCase() : ''}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trick.stances.map((stance) => (
              <tr key={stance}>
                <th>{stance}</th>
                {sides.map((side) => {
                  const spec: VariantSpec = { trickId: trick.id, side, stance, obstacle };
                  const key = makeKey(spec);
                  const p = progress[key];
                  const fresh = freshness(p, now);
                  return (
                    <td key={side ?? '-'}>
                      <button className={'cell' + (projectKey === key ? ' project' : '')} onClick={() => setCell(spec)} aria-label={trickName(spec, getLang())}>
                        <LevelDot level={p?.level ?? 0} dormant={p?.dormant} />
                        {fresh !== undefined && fresh < 1 && <span className="fade" style={{ opacity: 1 - fresh }} title="fading" />}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted small">{t('trickTapCell')}</p>
      </section>

      <section>
        <h3>{t('trickSteps')}</h3>
        <ol className="steps">
          {trick.steps.map((s, i) => (
            <li key={i}>{L(s)}</li>
          ))}
        </ol>
      </section>

      {trick.sides && <SideGuide trickId={trick.id} obstacle={obstacle} footing={footing} />}

      {trick.sideNotes && (
        <section>
          {trick.sideNotes.bs && (
            <p>
              <strong>BS</strong> — {L(trick.sideNotes.bs)}
            </p>
          )}
          {trick.sideNotes.fs && (
            <p>
              <strong>FS</strong> — {L(trick.sideNotes.fs)}
            </p>
          )}
        </section>
      )}

      <section>
        <h3>{t('trickMistakes')}</h3>
        <ul className="mistakes">
          {trick.mistakes.map((m, i) => (
            <li key={i}>{L(m)}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>{t('trickObstacleTips')}</h3>
        <ul className="plain tips-list">
          {trick.obstacles
            .filter((o) => trick.obstacleTips[o])
            .map((o) => (
              <li key={o}>
                <span className="swatch" style={{ background: OBSTACLES[o].color }} />
                <div>
                  <strong>{L(OBSTACLES[o].label)}</strong>
                  <div className="muted">{L(trick.obstacleTips[o])}</div>
                </div>
              </li>
            ))}
        </ul>
      </section>

      {(trick.prereqs.length > 0 || children.length > 0) && (
        <section className="links">
          {trick.prereqs.length > 0 && (
            <>
              <h3>{t('trickPrereqs')}</h3>
              <ul className="chips">
                {trick.prereqs
                  .filter((p) => TRICK_BY_ID[p])
                  .map((p) => (
                    <li key={p} onClick={() => go('tricks/' + encodeURIComponent(p))}>
                      {TRICK_BY_ID[p].name}
                    </li>
                  ))}
              </ul>
            </>
          )}
          {children.length > 0 && (
            <>
              <h3>{t('trickUnlocks')}</h3>
              <ul className="chips">
                {children.map((c) => (
                  <li key={c.id} onClick={() => go('tricks/' + encodeURIComponent(c.id))}>
                    {c.name}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      <a className="btn" href={tutorialUrl({ trickId: trick.id, side: sides[0], stance: 'regular' })} target="_blank" rel="noreferrer">
        ▶ {t('trickTutorial')}
      </a>

      {!archived[trick.id] && (
        <button className="btn ghost archive-btn" onClick={() => archiveTrick(trick.id)}>
          🗄 {t('archAction')}
        </button>
      )}
      {!archived[trick.id] && <p className="muted small">{t('archHint')}</p>}

      <Sheet open={!!cell} onClose={() => setCell(undefined)} title={cellKey ? `${variantTitle(cellKey)} · ${L(OBSTACLES[obstacle].label)}` : ''}>
        {cell && cellKey && (
          <>
            <Segmented
              value={progress[cellKey]?.level ?? 0}
              options={([0, 1, 2, 3, 4] as Level[]).map((l) => ({ value: l, label: levelLabel(l) }))}
              onChange={(l) => setLevel(cellKey, l)}
              small
            />
            {progress[cellKey] && progress[cellKey].attempts > 0 && (
              <p className="muted small">
                {progress[cellKey].landed} / {progress[cellKey].attempts}
              </p>
            )}
            {projectKey === cellKey ? (
              <p className="accent-text">🎯 {t('trickIsProject')}</p>
            ) : (
              <button
                className="btn primary"
                onClick={() => {
                  setProject(cellKey);
                  setCell(undefined);
                }}
              >
                🎯 {t('trickSetProject')}
              </button>
            )}
          </>
        )}
      </Sheet>
    </div>
  );
}

// "FS or BS: how to tell": a top-down sketch of the approach and the slide, plus the rules in words.

import { useState } from 'react';
import { TRICKS } from './data/tricks';
import { sideFacts, type SideFacts } from './domain/sides';
import type { Footing, ObstacleType, Side } from './domain/types';
import { t, type StringKey } from './i18n';
import { Sheet } from './ui';

const W = 300;
const H = 150;

/** The facts as short lines of text. */
export function sideLines(f: SideFacts): string[] {
  const out: StringKey[] = [];
  if (f.shape === 'ramp') return [t(f.chestToWall ? 'sideChestWall' : 'sideBackWall')];
  out.push(f.approach === 'toes' ? 'sideApproachToes' : 'sideApproachHeels');
  if (f.shape === 'grind') out.push('sideAlong');
  if (f.facing) out.push(f.facing === 'forward' ? 'sideFacingForward' : 'sideFacingBack');
  if (f.over) out.push(f.over === 'front' ? 'sideOverFront' : 'sideOverBack');
  if (f.shape === 'nose') out.push('sideNoseOn');
  if (f.shape === 'tail') out.push('sideTailOn');
  return out.map((k) => t(k));
}

/** One line for the session screen: "obstacle behind · facing forward". */
export function sideShort(f: SideFacts): string {
  if (f.shape === 'ramp') return t(f.chestToWall ? 'sideShortChest' : 'sideShortBackWall');
  const parts = [t(f.approach === 'toes' ? 'sideShortToes' : 'sideShortHeels')];
  if (f.facing) parts.push(t(f.facing === 'forward' ? 'sideShortForward' : 'sideShortBack'));
  return parts.join(' · ');
}

/** The rider seen from above: a head and an arrow for where the chest points. */
function Head({ x, y, dir }: { x: number; y: number; dir: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${dir})`}>
      <line x1={5} y1={0} x2={19} y2={0} stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M 24 0 L 16 -5 L 16 5 Z" fill="#fff" />
      <circle r={5.5} fill="#111" stroke="#fff" strokeWidth={2} />
    </g>
  );
}

/** A deck seen from above, nose marked. Centered on (x, y), angle in degrees (0 = nose to the right). */
function Deck({ x, y, angle, highlight }: { x: number; y: number; angle: number; highlight?: 'nose' | 'tail' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x={-26} y={-7} width={52} height={14} rx={7} fill="#2b2b2b" stroke="#d7ff3a" strokeWidth={1.6} />
      <line x1={14} y1={-7} x2={14} y2={7} stroke="#777" strokeWidth={2} />
      <line x1={-14} y1={-7} x2={-14} y2={7} stroke="#777" strokeWidth={2} />
      <circle cx={21} cy={0} r={3} fill="#d7ff3a" />
      {highlight === 'nose' && <rect x={12} y={-9} width={16} height={18} rx={6} fill="none" stroke="#fff" strokeWidth={1.4} strokeDasharray="3 2" />}
      {highlight === 'tail' && <rect x={-28} y={-9} width={16} height={18} rx={6} fill="none" stroke="#fff" strokeWidth={1.4} strokeDasharray="3 2" />}
    </g>
  );
}

/**
 * The sketch: rolling left to right. For a regular rider rolling forward the toes point down the picture;
 * for goofy everything flips top to bottom.
 */
export function SideDiagram({ facts, footing }: { facts: SideFacts; footing: Footing }) {
  const flip = footing === 'goofy';
  const fy = (y: number) => (flip ? H - y : y);
  // Angles flip with the picture.
  const fa = (a: number) => (flip ? -a : a);

  if (facts.shape === 'ramp') {
    const turnLeft = facts.chestToWall === !flip; // toes point right of travel for regular rolling forward
    const sx = turnLeft ? -1 : 1;
    const topY = 26;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="side-diagram" role="img" aria-label={sideLines(facts).join('. ')}>
        <defs>
          <linearGradient id="ramp-g" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#f472b6" stopOpacity="0.05" />
            <stop offset="1" stopColor="#f472b6" stopOpacity="0.55" />
          </linearGradient>
          <marker id="sd-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#d7ff3a" />
          </marker>
        </defs>
        <rect x={40} y={topY} width={220} height={80} fill="url(#ramp-g)" />
        <line x1={40} y1={topY} x2={260} y2={topY} stroke="#eee" strokeWidth={4} />
        <text x={262} y={topY - 6} className="sd-label" textAnchor="end">
          {t('sideCoping')}
        </text>
        <path
          d={`M 150 ${H - 8} L 150 ${topY + 22} C 150 ${topY + 2} ${150 + sx * 46} ${topY + 2} ${150 + sx * 46} ${topY + 26} L ${150 + sx * 46} ${H - 8}`}
          fill="none"
          stroke="#d7ff3a"
          strokeWidth={3}
          strokeDasharray="6 4"
          markerEnd="url(#sd-arrow)"
        />
        <Head x={150} y={topY + 34} dir={facts.chestToWall ? -90 : 90} />
      </svg>
    );
  }

  // Street: path on top for toe-side obstacles (they're below the rider's toes), bottom for heel-side ones.
  const barY = 75;
  const pathY = facts.approach === 'toes' ? 32 : 118;
  const nearSign = pathY < barY ? -1 : 1; // which way the rider's side of the bar is
  const toesDir = 90; // toes point down the picture (regular)
  const approachX = 70;
  const slideX = 210;

  // Where the board ends up, and where the rider looks.
  let deck: { x: number; y: number; angle: number; highlight?: 'nose' | 'tail' } = { x: slideX, y: barY, angle: 0 };
  let look = toesDir;
  if (facts.shape === 'grind') {
    const tilt = facts.pose === 'crooked' || facts.pose === 'feeble' ? 1 : facts.pose === 'smith' ? -1 : 0;
    // Nose toward the far side (crooked, feeble) or down on the near side (smith).
    deck = { x: slideX, y: barY, angle: tilt * -nearSign * 16 };
  } else {
    // Facing forward means the nose points up the picture (left shoulder up for regular).
    const noseUp = facts.facing === 'forward';
    const angle = noseUp ? -90 : 90;
    look = facts.facing === 'forward' ? 0 : 180;
    const noseY = noseUp ? -1 : 1;
    if (facts.shape === 'nose') deck = { x: slideX, y: barY - noseY * 19, angle, highlight: 'nose' };
    else if (facts.shape === 'tail' || facts.shape === 'blunt') deck = { x: slideX, y: barY + noseY * (facts.shape === 'blunt' ? 15 : 19), angle, highlight: 'tail' };
    else deck = { x: slideX, y: barY, angle };
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="side-diagram" role="img" aria-label={sideLines(facts).join('. ')}>
      <defs>
        <marker id="sd-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#d7ff3a" />
        </marker>
      </defs>
      {/* the obstacle */}
      <rect x={130} y={fy(barY) - 6} width={165} height={12} rx={3} fill="#ffb547" />
      {/* the line you ride */}
      <path d={`M 8 ${fy(pathY)} L 120 ${fy(pathY)} Q 150 ${fy(pathY)} 168 ${fy(barY + nearSign * 6)}`} fill="none" stroke="#d7ff3a" strokeWidth={3} strokeDasharray="6 4" markerEnd="url(#sd-arrow)" />
      {/* on approach */}
      <Deck x={approachX} y={fy(pathY)} angle={0} />
      <Head x={approachX} y={fy(pathY)} dir={fa(toesDir)} />
      <text x={approachX + 34} y={fy(pathY + 22)} className="sd-label" textAnchor="start" dominantBaseline="central">
        {t('sideToes')}
      </text>
      {/* in the trick */}
      <Deck x={deck.x} y={fy(deck.y)} angle={fa(deck.angle)} highlight={deck.highlight} />
      <Head x={deck.x} y={fy(deck.y)} dir={fa(look)} />
    </svg>
  );
}

/** Both sides of a trick, side by side, with the words. */
export function SideGuide({ trickId, obstacle, footing, only }: { trickId: string; obstacle?: ObstacleType; footing: Footing; only?: Side }) {
  const [cheat, setCheat] = useState(false);
  const sides: Side[] = only ? [only] : ['bs', 'fs'];
  const facts = sides.map((s) => ({ side: s, f: sideFacts(trickId, s, obstacle) })).filter((x): x is { side: Side; f: SideFacts } => !!x.f);
  if (!facts.length) return null;
  const named = facts[0].f.namedBy;
  const flipped = facts[0].f.shape === 'nose';
  return (
    <section className="side-guide">
      <h3>{t('sideTitle')}</h3>
      <div className="side-grid">
        {facts.map(({ side, f }) => (
          <div key={side} className="side-card">
            <strong className="side-name">{side.toUpperCase()}</strong>
            <SideDiagram facts={f} footing={footing} />
            <ul className="plain side-lines">
              {sideLines(f).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {named === 'turn' && facts[0].f.shape !== 'ramp' && <p className="muted small">{t(flipped ? 'sideNamedTurnFlip' : 'sideNamedTurn')}</p>}
      <button className="btn ghost small" onClick={() => setCheat(true)}>
        {t('sideCheat')}
      </button>
      <CheatSheet open={cheat} onClose={() => setCheat(false)} />
    </section>
  );
}

/** Every sided trick in one table: how to tell FS from BS. */
export function CheatSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const rows = TRICKS.filter((tr) => tr.sides && sideFacts(tr.id, 'fs'));
  return (
    <Sheet open={open} onClose={onClose} title={t('sideCheat')}>
      <p>{t('sideRuleGrind')}</p>
      <p>{t('sideRuleTurn')}</p>
      <p>{t('sideRuleRamp')}</p>
      <p className="muted small">{t('sideRuleStance')}</p>
      <table className="cheat">
        <thead>
          <tr>
            <th>{t('sideColTrick')}</th>
            <th>FS</th>
            <th>BS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((tr) => (
            <tr key={tr.id}>
              <th>{tr.name}</th>
              <td>{sideShort(sideFacts(tr.id, 'fs')!)}</td>
              <td>{sideShort(sideFacts(tr.id, 'bs')!)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Sheet>
  );
}

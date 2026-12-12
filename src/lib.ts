// Small browser helpers: backup files, calendar reminders, share cards.
import { t } from './i18n';

export function downloadFile(name: string, content: Blob | string, type = 'application/octet-stream') {
  const blob = typeof content === 'string' ? new Blob([content], { type }) : content;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function readFileText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsText(file);
  });
}

export function readFileDataUrl(file: File, maxSide = 1600): Promise<string> {
  // Downscale big photos so they fit comfortably in browser storage.
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => reject(new Error('image'));
    img.src = url;
  });
}

const ICS_DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

/** A weekly recurring "Skate session" event, as an .ics file. */
export function weeklySessionIcs(day: number, time: string, title: string, minutes = 120): string {
  const [hh, mm] = time.split(':').map(Number);
  const start = new Date();
  start.setHours(hh, mm, 0, 0);
  const diff = (day - start.getDay() + 7) % 7;
  start.setDate(start.getDate() + (diff === 0 && start.getTime() < Date.now() ? 7 : diff));
  const end = new Date(start.getTime() + minutes * 60000);
  const fmt = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Skategress//EN',
    'BEGIN:VEVENT',
    `UID:skategress-${Date.now()}@skategress`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `RRULE:FREQ=WEEKLY;BYDAY=${ICS_DAYS[day]}`,
    `SUMMARY:${title}`,
    'DESCRIPTION:Open Skategress and make a plan before you go.',
    'BEGIN:VALARM',
    'TRIGGER:-PT60M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${title}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

/** Draw a story-sized card (1080x1920) for a milestone and share or download it. */
export async function shareCard(opts: { kicker: string; headline: string; sub?: string }) {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0e0e0e';
  ctx.fillRect(0, 0, W, H);
  // griptape grain
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  }
  ctx.fillStyle = '#d7ff3a';
  ctx.fillRect(0, 0, W, 24);
  ctx.fillRect(0, H - 24, W, 24);

  ctx.fillStyle = '#d7ff3a';
  ctx.font = '800 54px system-ui, -apple-system, sans-serif';
  ctx.fillText(opts.kicker.toUpperCase(), 90, 640);

  ctx.fillStyle = '#f5f5f0';
  ctx.font = '900 132px system-ui, -apple-system, sans-serif';
  const words = opts.headline.toUpperCase().split(' ');
  let line = '';
  let y = 800;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > W - 180 && line) {
      ctx.fillText(line, 90, y);
      line = w;
      y += 150;
    } else line = test;
  }
  ctx.fillText(line, 90, y);

  if (opts.sub) {
    ctx.fillStyle = '#9a9a92';
    ctx.font = '500 52px system-ui, -apple-system, sans-serif';
    ctx.fillText(opts.sub, 90, y + 120);
  }
  ctx.fillStyle = '#f5f5f0';
  ctx.font = '900 64px system-ui, -apple-system, sans-serif';
  ctx.fillText('SKATEGRESS', 90, H - 140);

  const blob: Blob = await new Promise((res) => canvas.toBlob((b) => res(b!), 'image/png'));
  const file = new File([blob], 'skategress.png', { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title: 'Skategress' });
      return;
    } catch {
      // cancelled: fall through to download
    }
  }
  downloadFile('skategress.png', blob);
}

export function shareTexts(trick: string, year?: number): { kicker: string; headline: string } {
  return year
    ? { kicker: t('sessShare'), headline: t('shareCardSince', { trick, year }) }
    : { kicker: t('sessShare'), headline: t('shareCardFirst', { trick }) };
}

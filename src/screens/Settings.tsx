import { useRef, useState } from 'react';
import { getLang, setLang, t } from '../i18n';
import { DAY } from '../domain/mastery';
import { downloadFile, readFileText, weeklySessionIcs } from '../lib';
import { exportData, isBackup, useStore } from '../store';
import { formatDate, Segmented, Sheet } from '../ui';
import { ExperienceFields, experienceOf } from './Onboarding';

export function backup() {
  const s = useStore.getState();
  const date = new Date().toISOString().slice(0, 10);
  downloadFile(`skategress-backup-${date}.json`, JSON.stringify(exportData(s)), 'application/json');
  s.markBackup();
}

/** A gentle reminder: data lives only on this device. */
export function BackupNudge() {
  const last = useStore((s) => s.lastBackupAt);
  const sessions = useStore((s) => s.sessions.length);
  if (sessions < 2) return null;
  if (last && Date.now() - last < 21 * DAY) return null;
  return (
    <div className="card nudge">
      <p className="small">{t('backupNudge')}</p>
      <button className="btn small" onClick={backup}>
        {t('backupNow')}
      </button>
    </div>
  );
}

const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

export function Settings() {
  const profile = useStore((s) => s.profile);
  const setProfile = useStore((s) => s.setProfile);
  const lastBackupAt = useStore((s) => s.lastBackupAt);
  const importData = useStore((s) => s.importData);
  const reset = useStore((s) => s.reset);
  const fileInput = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | undefined>();
  const [day, setDay] = useState(6);
  const [time, setTime] = useState('10:00');
  const [confirmReset, setConfirmReset] = useState(false);
  const lang = getLang();

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn ghost small" onClick={() => history.back()}>
          ‹
        </button>
        <h1 className="grow">{t('settings')}</h1>
      </header>

      <section className="card">
        <span className="field-label">{t('setLang')}</span>
        <Segmented
          value={profile.lang}
          options={[
            { value: 'en', label: 'English' },
            { value: 'ru', label: 'Русский' },
          ]}
          onChange={(l) => {
            setLang(l);
            setProfile({ lang: l });
          }}
        />
        <span className="field-label">{t('setFooting')}</span>
        <Segmented
          value={profile.footing}
          options={[
            { value: 'regular', label: 'Regular' },
            { value: 'goofy', label: 'Goofy' },
          ]}
          onChange={(footing) => setProfile({ footing })}
        />
        <span className="field-label">{t('setExperience')}</span>
        <ExperienceFields
          experience={experienceOf(profile)}
          pastYear={profile.pastYear ?? 2007}
          returnYear={profile.returnYear ?? 2020}
          onChange={(p) => {
            const experience = p.experience ?? experienceOf(profile);
            const returned = experience === 'returned';
            setProfile({
              experience,
              pastYear: returned ? p.pastYear ?? profile.pastYear ?? 2007 : undefined,
              returnYear: returned ? p.returnYear ?? profile.returnYear ?? 2020 : undefined,
            });
          }}
        />
      </section>

      <section className="card">
        <h3>{t('setBackup')}</h3>
        <p className="muted small">{t('setBackupText')}</p>
        <p className="small">{lastBackupAt ? t('setLastBackup', { date: formatDate(lastBackupAt, lang) }) : t('setNeverBackup')}</p>
        <div className="row gap wrap">
          <button className="btn" onClick={backup}>
            ⤓ {t('setExport')}
          </button>
          <button className="btn ghost" onClick={() => fileInput.current?.click()}>
            ⤒ {t('setImport')}
          </button>
        </div>
        {msg && <p className="small accent-text">{msg}</p>}
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            try {
              const data = JSON.parse(await readFileText(f));
              if (!isBackup(data)) throw new Error('not a backup');
              importData(data);
              setLang(data.profile.lang);
              setMsg(t('setImportOk'));
            } catch {
              setMsg(t('setImportFail'));
            }
          }}
        />
      </section>

      <section className="card">
        <h3>{t('setCalendar')}</h3>
        <p className="muted small">{t('setCalendarText')}</p>
        <span className="field-label">{t('setCalendarDay')}</span>
        <Segmented small value={day} options={(lang === 'ru' ? DAYS_RU : DAYS_EN).map((d, i) => ({ value: i, label: d }))} onChange={setDay} />
        <label className="field">
          <span className="field-label">{t('setCalendarTime')}</span>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
        <button className="btn" onClick={() => downloadFile('skategress-session.ics', weeklySessionIcs(day, time, 'Skate session 🛹'), 'text/calendar')}>
          📅 {t('setCalendarAdd')}
        </button>
      </section>

      <section className="card">
        <h3>{t('setInstall')}</h3>
        <p className="muted small">{t('setInstallText')}</p>
      </section>

      <p className="muted small disclaimer">{t('setDisclaimer')}</p>

      <button className="btn ghost danger small" onClick={() => setConfirmReset(true)}>
        {t('setReset')}
      </button>
      <p className="muted small version">
        Skategress v{__APP_VERSION__} · {__APP_BUILD__}
      </p>

      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title={t('setReset')}>
        <p>{t('setResetConfirm')}</p>
        <div className="row gap">
          <button className="btn ghost" onClick={() => setConfirmReset(false)}>
            {t('cancel')}
          </button>
          <button
            className="btn danger"
            onClick={() => {
              reset();
              setConfirmReset(false);
              window.location.hash = '/today';
            }}
          >
            {t('setReset')}
          </button>
        </div>
      </Sheet>
    </div>
  );
}

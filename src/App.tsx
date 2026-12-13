import { useEffect } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { detectLang, setLang, t } from './i18n';
import { useStore } from './store';
import { go, useRoute } from './ui';
import { Debrief } from './screens/Debrief';
import { Onboarding } from './screens/Onboarding';
import { Park } from './screens/Park';
import { Progress } from './screens/Progress';
import { Session } from './screens/Session';
import { Settings } from './screens/Settings';
import { Today } from './screens/Today';
import { TrickDetail, Tricks } from './screens/Tricks';

// The browser only looks for a new version when the app is opened from scratch. A home-screen app
// mostly comes back from the background instead, so also look on every return and once an hour;
// a new version then installs and the page reloads into it.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    const check = () => {
      if (navigator.onLine) registration.update().catch(() => {});
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
    setInterval(check, 60 * 60 * 1000);
  },
});

const TABS = [
  { id: 'today', icon: '◎', label: () => t('navToday') },
  { id: 'park', icon: '▦', label: () => t('navPark') },
  { id: 'tricks', icon: '✦', label: () => t('navTricks') },
  { id: 'progress', icon: '↗', label: () => t('navProgress') },
];

export function App() {
  const hydrated = useStore((s) => s.hydrated);
  const profile = useStore((s) => s.profile);
  const route = useRoute();

  // First run: pick the language from the browser.
  useEffect(() => {
    if (!hydrated) return;
    if (!profile.onboarded && !localStorage.getItem('skategress-lang-picked')) {
      const lang = detectLang();
      useStore.getState().setProfile({ lang });
      localStorage.setItem('skategress-lang-picked', '1');
    }
    // Ask the browser not to evict our data (honoured for installed apps).
    navigator.storage?.persist?.().catch(() => undefined);
  }, [hydrated, profile.onboarded]);

  setLang(profile.lang);

  if (!hydrated) return <div className="splash">SKATE<span>GRESS</span></div>;
  if (!profile.onboarded) return <Onboarding />;

  const [page, arg] = route;
  const fullscreen = page === 'session' || page === 'debrief';

  let screen;
  switch (page) {
    case 'session':
      screen = <Session />;
      break;
    case 'debrief':
      screen = <Debrief />;
      break;
    case 'park':
      screen = <Park />;
      break;
    case 'tricks':
      screen = arg ? <TrickDetail key={arg} id={arg} /> : <Tricks />;
      break;
    case 'progress':
      screen = <Progress />;
      break;
    case 'settings':
      screen = <Settings />;
      break;
    default:
      screen = <Today />;
  }

  return (
    <div className={'app' + (fullscreen ? ' fullscreen' : '')}>
      <main>{screen}</main>
      {!fullscreen && (
        <nav className="tabbar">
          {TABS.map((tab) => (
            <button key={tab.id} className={page === tab.id || (tab.id === 'today' && !TABS.some((x) => x.id === page) && page !== 'settings') ? 'on' : ''} onClick={() => go(tab.id)}>
              <span className="tab-icon" aria-hidden>
                {tab.icon}
              </span>
              <span>{tab.label()}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

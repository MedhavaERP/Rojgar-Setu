import { createRoot } from 'react-dom/client';
import '@fontsource/hind/500.css';
import '@fontsource/hind/600.css';
import '@fontsource/hind/700.css';
import '@fontsource-variable/inter';
import '@fontsource-variable/noto-sans-devanagari';
import '@fontsource-variable/noto-sans-gujarati';
import '@fontsource-variable/noto-sans-bengali';
import '@fontsource-variable/noto-sans-oriya';
import './tokens.js';
import './style.css';
import App from './App.jsx';
import { Component } from 'react';
import { KEY } from './store.js';
import { t } from './i18n.js';

// If anything breaks, show a way back instead of an empty page.
class Guard extends Component {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  render() {
    if (!this.state.broken) return this.props.children;
    let lang = 'hi'; try { lang = JSON.parse(localStorage.getItem(KEY))?.lang || 'hi'; } catch { /* keep Hindi */ }
    return <main className="crash"><h1>{t(lang, 'crash')}</h1><button type="button" className="btn primary" onClick={() => location.reload()}>{t(lang, 'reload')}</button><button type="button" className="btn outline" onClick={() => { try { localStorage.removeItem(KEY); } catch { /* nothing saved */ } location.reload(); }}>{t(lang, 'startOver')}</button></main>;
  }
}

createRoot(document.getElementById('root')).render(<Guard><App /></Guard>);
if (!__SINGLE__ && import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then((reg) => {
    // Files that loaded before the worker started are sent to it, so even the first visit works offline afterwards.
    const urls = performance.getEntriesByType('resource').map((r) => r.name).filter((x) => x.startsWith(location.origin) && !x.endsWith('sw.js'));
    reg.active?.postMessage({ keep: [location.href.split('#')[0], ...new Set(urls)] });
  }).catch(() => {});
}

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

createRoot(document.getElementById('root')).render(<App />);
if (!__SINGLE__ && import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});

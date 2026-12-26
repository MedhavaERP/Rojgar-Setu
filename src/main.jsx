import { createRoot } from 'react-dom/client';
import '@fontsource-variable/anek-latin';
import '@fontsource-variable/anek-devanagari';
import '@fontsource-variable/anek-gujarati';
import '@fontsource-variable/anek-bangla';
import '@fontsource-variable/anek-odia';
import './style.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
if (!__SINGLE__ && import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});

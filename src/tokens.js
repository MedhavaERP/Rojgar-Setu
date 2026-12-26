// Brand colours from the project rule book. style.css reads them as --primary, --text-dark and so on.
export const NK = {
  bg: '#F8F9FA', card: '#FFFFFF', heroBg: 'linear-gradient(135deg, #0A2540 0%, #1E3A8A 55%, #1D4ED8 100%)',
  primary: '#2563EB', primaryHover: '#1D4ED8', primaryLight: '#EFF6FF', accentOrange: '#FF7555',
  textDark: '#0F172A', textBody: '#334155', textMute: '#64748B', border: '#E2E8F0', borderDark: '#CBD5E1',
  success: '#16A34A', successLight: '#DCFCE7', star: '#F59E0B', chipBg: '#F1F5F9',
};
for (const [k, v] of Object.entries(NK)) document.documentElement.style.setProperty('--' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()), v);

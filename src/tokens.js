// Brand colours. style.css reads them as --primary, --text-dark and so on.
export const NK = {
  bg: '#F5F6FA', card: '#FFFFFF', heroBg: '#121A5C',
  primary: '#2B3BCB', primaryHover: '#1F2CA3', primaryLight: '#EDEFFF', accent: '#FFB31A',
  textDark: '#12163A', textBody: '#3A3F5F', textMute: '#62678A', border: '#E3E5F0', borderDark: '#C6CADF',
  success: '#157347', successLight: '#DDF3E6', star: '#E89B00', chipBg: '#EFF1F8',
};
for (const [k, v] of Object.entries(NK)) document.documentElement.style.setProperty('--' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()), v);

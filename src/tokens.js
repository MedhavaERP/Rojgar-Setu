// Brand colours. style.css reads them as --primary, --text-dark and so on.
export const NK = {
  bg: '#F7F9FC', card: '#FFFFFF', heroBg: '#E8F0FF', footBg: '#EDF3FE',
  primary: '#1F63E9', primaryHover: '#184FC0', primaryLight: '#EAF1FF', accent: '#FF9F1C',
  textDark: '#12163A', textBody: '#3A3F5F', textMute: '#62678A', tintLine: '#D5E0F5', border: '#E3E5F0', borderDark: '#C6CADF',
  success: '#157347', successLight: '#DDF3E6', star: '#E89B00', chipBg: '#EFF1F8',
};
for (const [k, v] of Object.entries(NK)) document.documentElement.style.setProperty('--' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()), v);

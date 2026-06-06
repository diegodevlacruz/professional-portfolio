// Brand tokens + step list for the monolith→modern animation.

export const PALETTE = {
  bg:        '#f5f1e8',
  ink:       '#16212e',
  inkMid:    '#4a5b6e',
  inkDim:    '#8a96a3',
  panel:     '#0e1a2b',
  panelLine: '#1f2d42',
  terra:     '#d97757',
  mint:      '#1f8a5b',
  blue:      '#2a6fdb',
  amber:     '#e0a23a',
  rose:      '#c44d56',
  cream:     '#fbf8f1',
};

export const MONO = 'JetBrains Mono, ui-monospace, SFMono-Regular, monospace';
export const SANS = 'Inter, system-ui, sans-serif';

export const STEPS = [
  { id: '01', start: 0,  end: 3,  label: 'A monolith system · 2015' },
  { id: '02', start: 3,  end: 6,  label: 'Java 7 → Java 8' },
  { id: '03', start: 6,  end: 9,  label: 'jQuery / AJAX → React' },
  { id: '04', start: 9,  end: 12, label: 'JDBC → Spring Data JPA' },
  { id: '05', start: 12, end: 15, label: 'Tomcat WAR → Docker' },
  { id: '06', start: 15, end: 18, label: 'Monolith → Microservices' },
  { id: '07', start: 18, end: 20, label: 'Modern stack · 2026' },
];

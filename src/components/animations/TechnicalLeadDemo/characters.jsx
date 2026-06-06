// characters.jsx — Person component, team roster, and small visual primitives
import React from 'react';

const ROLE_COLORS = {
  TL:      { body: '#d97757', head: '#e8a987', accent: '#a8492a', label: 'TECH LEAD' },
  SM:      { body: '#8b6cb8', head: '#b39bd1', accent: '#5c4583', label: 'SCRUM' },
  BE:      { body: '#3b6ea8', head: '#7ba0c8', accent: '#23456e', label: 'BACKEND' },
  FE:      { body: '#3fa89a', head: '#7fc8bd', accent: '#1f6e63', label: 'FRONTEND' },
  QA:      { body: '#c47a96', head: '#dba6b9', accent: '#8a4a64', label: 'QA' },
  DO:      { body: '#4f5a66', head: '#8a939c', accent: '#2c343d', label: 'DEVOPS' },
  BIZ:     { body: '#6b6458', head: '#a09684', accent: '#403c34', label: 'BUSINESS' },
};

// Roster: 10 team members + TL (defined separately)
const TEAM = [
  { id: 'sm1', role: 'SM' },
  { id: 'be1', role: 'BE' }, { id: 'be2', role: 'BE' },
  { id: 'be3', role: 'BE' }, { id: 'be4', role: 'BE' },
  { id: 'fe1', role: 'FE' }, { id: 'fe2', role: 'FE' }, { id: 'fe3', role: 'FE' },
  { id: 'qa1', role: 'QA' }, { id: 'qa2', role: 'QA' },
  { id: 'do1', role: 'DO' },
];

// Person: feet = center-bottom of the figure.
function Person({
  x, y,
  role = 'BE',
  scale = 1,
  showLabel = false,
  highlight = false,
  blocker = false,
  delivered = false,
  taskBadge = null,
  rotate = 0,
  opacity = 1,
}) {
  const c = ROLE_COLORS[role];
  const bodyW = 64 * scale;
  const bodyH = 78 * scale;
  const headR = 22 * scale;
  const headY = bodyH + headR * 1.6;

  return (
    <div style={{
      position: 'absolute',
      left: x, top: y,
      transform: `translate(-50%, -100%) rotate(${rotate}deg)`,
      width: bodyW * 1.6,
      height: headY + headR + 4,
      opacity,
      willChange: 'transform, opacity',
    }}>
      {highlight && (
        <div style={{
          position: 'absolute',
          left: '50%', bottom: -8,
          transform: 'translateX(-50%)',
          width: bodyW * 1.5, height: 18,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(217,119,87,0.45) 0%, rgba(217,119,87,0) 70%)',
        }}/>
      )}
      <div style={{
        position: 'absolute',
        left: '50%', bottom: 0,
        transform: 'translateX(-50%)',
        width: bodyW, height: bodyH,
        background: c.body,
        borderRadius: `${bodyW * 0.45}px ${bodyW * 0.45}px ${bodyW * 0.18}px ${bodyW * 0.18}px`,
        boxShadow: `inset 0 -8px 0 rgba(0,0,0,0.08)`,
      }}/>
      <div style={{
        position: 'absolute',
        left: '50%', bottom: bodyH - 4,
        transform: 'translateX(-50%)',
        width: bodyW * 0.35, height: 8,
        background: c.accent,
        opacity: 0.4,
        borderRadius: 4,
      }}/>
      <div style={{
        position: 'absolute',
        left: '50%', bottom: bodyH + 2,
        transform: 'translateX(-50%)',
        width: headR * 2, height: headR * 2,
        background: c.head,
        borderRadius: '50%',
        boxShadow: `inset -3px -4px 0 rgba(0,0,0,0.08)`,
      }}>
        <div style={{
          position: 'absolute',
          left: '50%', top: '52%',
          transform: 'translate(-50%, -50%)',
          width: headR * 1.1, display: 'flex', justifyContent: 'space-between',
        }}>
          <div style={{ width: 4 * scale, height: 4 * scale, background: '#1f1a14', borderRadius: '50%' }}/>
          <div style={{ width: 4 * scale, height: 4 * scale, background: '#1f1a14', borderRadius: '50%' }}/>
        </div>
      </div>
      {showLabel && (
        <div style={{
          position: 'absolute',
          left: '50%', top: '100%',
          transform: 'translate(-50%, 6px)',
          fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          fontSize: 11 * scale,
          fontWeight: 600,
          letterSpacing: '0.08em',
          color: c.accent,
          whiteSpace: 'nowrap',
        }}>
          {c.label}
        </div>
      )}
      {blocker && (
        <div style={{
          position: 'absolute',
          left: '50%',
          bottom: bodyH + headR * 2 + 6,
          transform: 'translateX(-50%)',
          width: 28, height: 28,
          background: '#d94747',
          color: '#fff',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 18,
          boxShadow: '0 4px 12px rgba(217,71,71,0.4)',
          animation: 'tl-jiggle 0.4s ease-in-out infinite alternate',
        }}>!</div>
      )}
      {delivered && (
        <div style={{
          position: 'absolute',
          left: '50%',
          bottom: bodyH + headR * 2 + 6,
          transform: 'translateX(-50%)',
          width: 28, height: 28,
          background: '#5ba36f',
          color: '#fff',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 16,
          boxShadow: '0 4px 12px rgba(91,163,111,0.45)',
        }}>✓</div>
      )}
      {taskBadge && !blocker && !delivered && (
        <div style={{
          position: 'absolute',
          left: '50%',
          bottom: bodyH + headR * 2 + 6,
          transform: 'translateX(-50%)',
          padding: '3px 8px',
          background: '#1f1a14',
          color: '#f6f4ef',
          borderRadius: 4,
          fontFamily: 'JetBrains Mono, monospace',
          fontWeight: 600,
          fontSize: 10,
          letterSpacing: '0.08em',
          whiteSpace: 'nowrap',
        }}>{taskBadge}</div>
      )}
    </div>
  );
}

function DocCard({ x, y, label = 'REQ', color = '#f6f4ef', accent = '#1f1a14', rotate = 0, scale = 1, opacity = 1 }) {
  return (
    <div style={{
      position: 'absolute',
      left: x, top: y,
      transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
      width: 56, height: 72,
      background: color,
      border: `2px solid ${accent}`,
      borderRadius: 6,
      boxShadow: '0 6px 14px rgba(31,26,20,0.18)',
      opacity,
      padding: '8px 6px',
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: 9,
      color: accent,
      letterSpacing: '0.08em',
      fontWeight: 700,
      willChange: 'transform, opacity',
    }}>
      <div style={{ height: 3, width: '70%', background: accent, marginBottom: 4, opacity: 0.7 }}/>
      <div style={{ height: 3, width: '90%', background: accent, marginBottom: 4, opacity: 0.4 }}/>
      <div style={{ height: 3, width: '60%', background: accent, marginBottom: 8, opacity: 0.4 }}/>
      <div style={{
        position: 'absolute', bottom: 6, left: 6, right: 6,
        textAlign: 'center', fontSize: 9, fontWeight: 800,
      }}>{label}</div>
    </div>
  );
}

export { Person, DocCard, ROLE_COLORS, TEAM };

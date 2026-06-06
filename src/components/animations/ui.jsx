// ui.jsx — Folio HR UI components: table, cursor, modal, search bar, popover.
import React from 'react';
import { Easing, clamp } from './animations.jsx';
import telcelLogo from './assets/telcel-logo.png';

// ── palette ─────────────────────────────────────────────────────────────────
export const PAL = {
  bg:      '#f7f9fc',
  surface: '#ffffff',
  ink:     '#0f1729',
  muted:   '#5b6577',
  faint:   '#8d97a8',
  line:    '#e6eaf1',
  lineSoft:'#eef1f6',
  blue:    '#2563eb',
  blueDeep:'#1d4ed8',
  blueSoft:'#eaf1ff',
  blueRing:'rgba(37, 99, 235, 0.18)',
  rowHover:'#f3f6fc',
  danger:  '#dc2626',
  dangerSoft:'#fde8e8',
  green:   '#10b981',
};

export const FONT = '"Inter", system-ui, -apple-system, sans-serif';
export const MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

// ── seed data ───────────────────────────────────────────────────────────────
export const SEED_ROWS = [
  { id: 'EMP-1024', name: 'Sarah Chen',   position: 'Product Designer',     team: 'Design',   phone: '+1 (555) 010-2847' },
  { id: 'EMP-1025', name: 'Marcus Lee',   position: 'Senior Engineer',      team: 'Platform', phone: '+1 (555) 010-9381' },
  { id: 'EMP-1026', name: 'Priya Patel',  position: 'Engineering Manager',  team: 'Platform', phone: '+1 (555) 010-4523' },
  { id: 'EMP-1027', name: 'James Okafor', position: 'Data Analyst',         team: 'Insights', phone: '+1 (555) 010-7820' },
  { id: 'EMP-1028', name: 'Elena Ruiz',   position: 'Backend Engineer',     team: 'Core',     phone: '+1 (555) 010-3146' },
  { id: 'EMP-1029', name: 'Tomás Vidal',  position: 'UX Researcher',        team: 'Design',   phone: '+1 (555) 010-6589' },
];

function teamColor(team) {
  const map = {
    Design:   { bg: '#fdf2fa', fg: '#9d174d', dot: '#db2777' },
    Platform: { bg: '#eef2ff', fg: '#3730a3', dot: '#4f46e5' },
    Insights: { bg: '#ecfdf5', fg: '#065f46', dot: '#059669' },
    Core:     { bg: '#fff7ed', fg: '#9a3412', dot: '#ea580c' },
    Growth:   { bg: '#eef9ff', fg: '#075985', dot: '#0284c7' },
  };
  return map[team] || { bg: '#f1f5f9', fg: '#334155', dot: '#475569' };
}

// ── Avatar ──────────────────────────────────────────────────────────────────
export function Avatar({ name, size = 28 }) {
  const initials = name.split(' ').map(p => p[0]).slice(0, 2).join('');
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const hue = h % 360;
  return (
    <div style={{
      width: size, height: size, borderRadius: size,
      background: `oklch(92% 0.04 ${hue})`,
      color: `oklch(40% 0.09 ${hue})`,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: FONT, fontSize: size * 0.42, fontWeight: 600,
      letterSpacing: '0.02em', flexShrink: 0,
    }}>{initials}</div>
  );
}

// ── TeamPill ────────────────────────────────────────────────────────────────
export function TeamPill({ team }) {
  const c = teamColor(team);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '3px 9px 3px 8px',
      background: c.bg, color: c.fg,
      borderRadius: 999,
      fontFamily: FONT, fontSize: 12, fontWeight: 500,
      letterSpacing: '-0.005em',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 6, background: c.dot }} />
      {team}
    </span>
  );
}

// ── Action icons ────────────────────────────────────────────────────────────
export function IconEdit({ size = 14, color = PAL.muted }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M11.3 2.7l2 2L5 13H3v-2l8.3-8.3z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}
export function IconTrash({ size = 14, color = PAL.muted }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 4.5h10M6.5 4.5V3h3v1.5M5 4.5l.6 8a1 1 0 001 .9h2.8a1 1 0 001-.9l.6-8" stroke={color} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}
export function IconSearch({ size = 14, color = PAL.faint }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4.2" stroke={color} strokeWidth="1.5"/>
      <path d="M10.2 10.2L13 13" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
export function IconPlus({ size = 14, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 3v10M3 8h10" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}
export function IconChevron({ size = 12, color = PAL.faint }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <path d="M3 4.5l3 3 3-3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ── App shell ───────────────────────────────────────────────────────────────
export function AppShell({ children }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: PAL.bg,
      fontFamily: FONT, color: PAL.ink,
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        height: 56, flexShrink: 0,
        background: PAL.surface,
        borderBottom: `1px solid ${PAL.line}`,
        display: 'flex', alignItems: 'center',
        padding: '0 28px', gap: 24,
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src={telcelLogo}
            alt="Telcel"
            style={{ height: 30, width: 'auto', display: 'block', borderRadius: 5 }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 12 }}>
          {['Dashboard', 'People', 'Teams', 'Payroll'].map((n, i) => (
            <div key={n} style={{
              padding: '7px 12px',
              fontSize: 13, fontWeight: 500,
              color: i === 1 ? PAL.blue : PAL.muted,
              background: i === 1 ? PAL.blueSoft : 'transparent',
              borderRadius: 6,
            }}>{n}</div>
          ))}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ fontSize: 12, color: PAL.faint, fontFamily: MONO }}>⌘K</div>
          <Avatar name="Alex Park" size={28} />
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

// ── Page header ─────────────────────────────────────────────────────────────
export function PageHeader({ addBtnState = 'idle', count }) {
  const isHover = addBtnState !== 'idle';
  const isPress = addBtnState === 'press';
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
      padding: '28px 32px 18px',
    }}>
      <div>
        <div style={{ fontSize: 12, color: PAL.faint, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          People
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 4 }}>
          <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>Employees</div>
          <div style={{ fontSize: 13, color: PAL.muted }}>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>{count}</span> active
          </div>
        </div>
      </div>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '9px 14px 9px 12px',
        background: isPress ? PAL.blueDeep : PAL.blue,
        color: '#fff', borderRadius: 8,
        fontSize: 13, fontWeight: 500,
        boxShadow: isHover
          ? `0 0 0 4px ${PAL.blueRing}, 0 1px 2px rgba(15,23,41,0.08)`
          : `0 1px 2px rgba(15,23,41,0.08)`,
        transform: isPress ? 'translateY(1px)' : 'none',
        transition: 'box-shadow 120ms, transform 60ms, background 120ms',
      }}>
        <IconPlus />
        New employee
      </div>
    </div>
  );
}

// ── Search bar ──────────────────────────────────────────────────────────────
export function SearchBar({ value, focused = false, caret = false }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      width: 280, padding: '8px 12px',
      background: PAL.surface,
      border: `1px solid ${focused ? PAL.blue : PAL.line}`,
      borderRadius: 8,
      boxShadow: focused ? `0 0 0 4px ${PAL.blueRing}` : 'none',
      transition: 'border-color 120ms, box-shadow 120ms',
    }}>
      <IconSearch size={14} color={focused ? PAL.blue : PAL.faint} />
      <div style={{
        flex: 1, fontSize: 13, color: value ? PAL.ink : PAL.faint,
        fontFamily: FONT, letterSpacing: '-0.005em',
        display: 'flex', alignItems: 'center', minHeight: 17,
      }}>
        {value || 'Search by name, ID, team…'}
        {focused && caret && (
          <span style={{
            display: 'inline-block', width: 1.5, height: 14,
            background: PAL.blue, marginLeft: 1,
            animation: 'caretBlink 1s steps(2) infinite',
          }}/>
        )}
      </div>
      {value && (
        <div style={{
          fontSize: 11, color: PAL.faint, fontFamily: MONO,
          padding: '2px 5px', border: `1px solid ${PAL.lineSoft}`, borderRadius: 4,
        }}>esc</div>
      )}
    </div>
  );
}

// ── Toolbar ─────────────────────────────────────────────────────────────────
export function Toolbar({ searchValue, searchFocused, searchCaret, resultText }) {
  return (
    <div style={{
      padding: '0 32px 14px',
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <SearchBar value={searchValue} focused={searchFocused} caret={searchCaret} />
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '8px 10px', background: PAL.surface,
        border: `1px solid ${PAL.line}`, borderRadius: 8,
        fontSize: 13, color: PAL.muted,
      }}>
        Team: All
        <IconChevron />
      </div>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '8px 10px', background: PAL.surface,
        border: `1px solid ${PAL.line}`, borderRadius: 8,
        fontSize: 13, color: PAL.muted,
      }}>
        Sort: ID asc
        <IconChevron />
      </div>
      {resultText && (
        <div style={{
          marginLeft: 'auto', fontSize: 12, color: PAL.muted,
          fontVariantNumeric: 'tabular-nums',
        }}>{resultText}</div>
      )}
    </div>
  );
}

// ── Row ─────────────────────────────────────────────────────────────────────
export function TableRow({
  row,
  enterProgress = 1,
  leaveProgress = 0,
  highlightOpacity = 0,
  rowActionState = 'idle',
  height = 56,
}) {
  const h = height * (1 - leaveProgress);
  const rowOpacity = (1 - leaveProgress * 1.4);
  const enterT = clamp(enterProgress, 0, 1);
  const ty = (1 - enterT) * -8;
  const opacityE = enterT;
  const bg = highlightOpacity > 0
    ? `rgba(37, 99, 235, ${0.06 * highlightOpacity})`
    : 'transparent';

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '110px 1.5fr 1.4fr 0.9fr 1.1fr 90px',
      alignItems: 'center', height: h, overflow: 'hidden',
      borderBottom: `1px solid ${PAL.lineSoft}`,
      background: bg,
      transform: `translateY(${ty}px)`,
      opacity: Math.max(0, rowOpacity * opacityE),
      transition: 'background 200ms',
      padding: '0 24px 0 28px', position: 'relative',
    }}>
      {highlightOpacity > 0 && (
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: 3, background: PAL.blue, opacity: highlightOpacity,
        }}/>
      )}
      <div style={{ fontFamily: MONO, fontSize: 12, color: PAL.faint, letterSpacing: '0.01em' }}>{row.id}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar name={row.name} />
        <div style={{ fontSize: 13.5, fontWeight: 500, color: PAL.ink, letterSpacing: '-0.005em' }}>{row.name}</div>
      </div>
      <div style={{ fontSize: 13, color: PAL.muted }}>{row.position}</div>
      <div><TeamPill team={row.team} /></div>
      <div style={{ fontFamily: MONO, fontSize: 12.5, color: PAL.muted, fontVariantNumeric: 'tabular-nums' }}>{row.phone}</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
        <ActionBtn icon="edit"  state={rowActionState === 'hover-edit'  ? 'hover' : rowActionState === 'press-edit'  ? 'press' : 'idle'} />
        <ActionBtn icon="trash" state={rowActionState === 'hover-trash' ? 'hover' : rowActionState === 'press-trash' ? 'press' : 'idle'} />
      </div>
    </div>
  );
}

export function ActionBtn({ icon, state = 'idle' }) {
  const isHover = state !== 'idle';
  const isPress = state === 'press';
  const isTrash = icon === 'trash';
  const hoverColor = isTrash ? PAL.danger : PAL.blue;
  const hoverBg    = isTrash ? PAL.dangerSoft : PAL.blueSoft;
  return (
    <div style={{
      width: 28, height: 28,
      display: 'grid', placeItems: 'center', borderRadius: 6,
      background: isHover ? hoverBg : 'transparent',
      border: `1px solid ${isHover ? hoverBg : 'transparent'}`,
      transform: isPress ? 'scale(0.94)' : 'scale(1)',
      transition: 'background 120ms, transform 60ms',
    }}>
      {icon === 'edit'
        ? <IconEdit color={isHover ? hoverColor : PAL.faint} />
        : <IconTrash color={isHover ? hoverColor : PAL.faint} />}
    </div>
  );
}

// ── Table shell ─────────────────────────────────────────────────────────────
export function TableHeader() {
  const cell = (label, extra = {}) => (
    <div style={{
      fontSize: 11, fontWeight: 600, color: PAL.faint,
      letterSpacing: '0.05em', textTransform: 'uppercase', ...extra,
    }}>{label}</div>
  );
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '110px 1.5fr 1.4fr 0.9fr 1.1fr 90px',
      padding: '12px 24px 12px 28px',
      borderBottom: `1px solid ${PAL.line}`,
      background: '#fbfcfe', alignItems: 'center',
    }}>
      {cell('Employee ID')}
      {cell('Name')}
      {cell('Position')}
      {cell('Team')}
      {cell('Phone')}
      {cell('', { textAlign: 'right' })}
    </div>
  );
}

export function TableCard({ children }) {
  return (
    <div style={{
      margin: '0 32px',
      background: PAL.surface,
      border: `1px solid ${PAL.line}`,
      borderRadius: 12, overflow: 'hidden',
      boxShadow: '0 1px 2px rgba(15,23,41,0.03), 0 8px 24px rgba(15,23,41,0.04)',
    }}>{children}</div>
  );
}

// ── Cursor ──────────────────────────────────────────────────────────────────
export function Cursor({ x, y, clickPulse = 0, label = null }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      pointerEvents: 'none',
      transform: 'translate(-2px, -2px)',
      zIndex: 50, willChange: 'transform, left, top',
    }}>
      {clickPulse > 0 && (
        <div style={{
          position: 'absolute', left: 6, top: 6,
          width: 36, height: 36, marginLeft: -18, marginTop: -18,
          borderRadius: 36, background: PAL.blue,
          opacity: 0.18 * (1 - clickPulse),
          transform: `scale(${0.4 + clickPulse * 0.9})`,
        }}/>
      )}
      <svg width="22" height="26" viewBox="0 0 22 26" style={{
        filter: 'drop-shadow(0 2px 4px rgba(15,23,41,0.25))',
      }}>
        <path
          d="M2 1.5 L2 19 L7 14.5 L10 22 L13 21 L10 13.5 L17 13.5 Z"
          fill="#ffffff" stroke="#0f1729"
          strokeWidth="1.4" strokeLinejoin="round"
        />
      </svg>
      {label && (
        <div style={{
          position: 'absolute', left: 24, top: 18,
          padding: '4px 8px',
          background: PAL.ink, color: '#fff',
          borderRadius: 6,
          fontSize: 11, fontWeight: 500, letterSpacing: '-0.005em',
          whiteSpace: 'nowrap', fontFamily: FONT,
        }}>{label}</div>
      )}
    </div>
  );
}

// ── Modal ───────────────────────────────────────────────────────────────────
export function Modal({ title, progress = 1, children, footer }) {
  const t = Easing.easeOutCubic(clamp(progress, 0, 1));
  return (
    <>
      <div style={{
        position: 'absolute', inset: 0,
        background: `rgba(15, 23, 41, ${0.32 * t})`,
        backdropFilter: `blur(${2 * t}px)`, zIndex: 30,
      }}/>
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: `translate(-50%, calc(-50% + ${(1 - t) * 10}px)) scale(${0.96 + 0.04 * t})`,
        width: 440, background: PAL.surface, borderRadius: 14,
        boxShadow: '0 20px 60px rgba(15,23,41,0.22), 0 4px 12px rgba(15,23,41,0.08)',
        opacity: t, zIndex: 31, overflow: 'hidden',
      }}>
        <div style={{ padding: '18px 22px 14px', borderBottom: `1px solid ${PAL.lineSoft}` }}>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</div>
        </div>
        <div style={{ padding: '18px 22px 4px' }}>{children}</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, padding: '14px 22px 18px' }}>
          {footer}
        </div>
      </div>
    </>
  );
}

// ── Form field ──────────────────────────────────────────────────────────────
export function Field({ label, value, focused = false, caret = false, placeholder = '', dropdown = false }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 11.5, fontWeight: 500, color: PAL.muted, marginBottom: 6, letterSpacing: '-0.005em' }}>
        {label}
      </div>
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '9px 11px', background: PAL.surface,
        border: `1px solid ${focused ? PAL.blue : PAL.line}`,
        borderRadius: 7,
        boxShadow: focused ? `0 0 0 3px ${PAL.blueRing}` : 'none',
        fontSize: 13, color: value ? PAL.ink : PAL.faint,
        minHeight: 20,
        transition: 'border-color 120ms, box-shadow 120ms',
      }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          {value || placeholder}
          {focused && caret && (
            <span style={{
              display: 'inline-block', width: 1.5, height: 14,
              background: PAL.blue, marginLeft: 1,
              animation: 'caretBlink 1s steps(2) infinite',
            }}/>
          )}
        </div>
        {dropdown && <IconChevron />}
      </div>
    </div>
  );
}

// ── Button ──────────────────────────────────────────────────────────────────
export function Button({ children, primary = false, state = 'idle' }) {
  const isHover = state !== 'idle';
  const isPress = state === 'press';
  if (primary) {
    return (
      <div style={{
        padding: '8px 14px',
        background: isPress ? PAL.blueDeep : PAL.blue,
        color: '#fff', borderRadius: 7,
        fontSize: 13, fontWeight: 500,
        boxShadow: isHover ? `0 0 0 3px ${PAL.blueRing}` : 'none',
        transform: isPress ? 'translateY(1px)' : 'none',
      }}>{children}</div>
    );
  }
  return (
    <div style={{
      padding: '8px 14px', background: PAL.surface,
      color: PAL.muted, border: `1px solid ${PAL.line}`,
      borderRadius: 7, fontSize: 13, fontWeight: 500,
    }}>{children}</div>
  );
}

// ── Confirm popover ─────────────────────────────────────────────────────────
export function ConfirmPopover({ x, y, progress = 1, confirmState = 'idle' }) {
  const t = Easing.easeOutCubic(clamp(progress, 0, 1));
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: 240, padding: 14,
      background: PAL.surface, borderRadius: 10,
      border: `1px solid ${PAL.line}`,
      boxShadow: '0 10px 30px rgba(15,23,41,0.16), 0 2px 6px rgba(15,23,41,0.06)',
      opacity: t,
      transform: `translateY(${(1 - t) * -6}px) scale(${0.96 + 0.04 * t})`,
      transformOrigin: 'top right', zIndex: 25,
    }}>
      <div style={{
        position: 'absolute', right: 14, top: -6,
        width: 12, height: 12, background: PAL.surface,
        borderTop: `1px solid ${PAL.line}`,
        borderLeft: `1px solid ${PAL.line}`,
        transform: 'rotate(45deg)',
      }}/>
      <div style={{ fontSize: 13, fontWeight: 600, color: PAL.ink, marginBottom: 4 }}>
        Remove employee?
      </div>
      <div style={{ fontSize: 12, color: PAL.muted, lineHeight: 1.4, marginBottom: 10 }}>
        This will archive the record. You can restore it from Trash within 30 days.
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
        <div style={{
          padding: '5px 10px', fontSize: 12, fontWeight: 500,
          color: PAL.muted, border: `1px solid ${PAL.line}`, borderRadius: 6,
        }}>Cancel</div>
        <div style={{
          padding: '5px 10px', fontSize: 12, fontWeight: 500,
          color: '#fff',
          background: confirmState === 'press' ? '#b91c1c' : PAL.danger,
          borderRadius: 6,
          boxShadow: confirmState !== 'idle' ? '0 0 0 3px rgba(220,38,38,0.18)' : 'none',
          transform: confirmState === 'press' ? 'translateY(1px)' : 'none',
        }}>Remove</div>
      </div>
    </div>
  );
}

// ── Caption ─────────────────────────────────────────────────────────────────
export function SceneCaption({ kicker, title }) {
  return (
    <div style={{
      position: 'absolute', left: 32, bottom: 28,
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 16px 10px 14px',
      background: 'rgba(15, 23, 41, 0.92)',
      color: '#fff', borderRadius: 999,
      boxShadow: '0 6px 18px rgba(15,23,41,0.18)', zIndex: 60,
    }}>
      <div style={{
        padding: '2px 8px',
        background: PAL.blue, color: '#fff',
        borderRadius: 999, fontSize: 10, fontWeight: 600, letterSpacing: '0.06em',
      }}>{kicker}</div>
      <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: '-0.005em' }}>{title}</div>
    </div>
  );
}

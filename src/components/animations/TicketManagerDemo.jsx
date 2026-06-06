// TicketManagerDemo.jsx — 19.5s animated ticket management walkthrough.
import React from 'react';
import { Easing, interpolate, clamp, useTime, Stage } from './animations.jsx';

const STAGE_W = 1280;
const STAGE_H = 720;

// ── Color palette ─────────────────────────────────────────────────────────────
const TM = {
  wine: '#7A1F2B',
  wineDeep: '#5C141C',
  wineSoft: '#F8EDEF',
  wineRing: 'rgba(122,31,43,0.18)',
  bg: '#FAF7F6',
  surface: '#FFFFFF',
  ink: '#1C1517',
  body: '#534A4D',
  muted: '#8B8085',
  border: '#ECE4E4',
  borderStrong: '#DDD2D2',
  sidebar: '#F3EEED',
  rowHover: '#FBF6F5',
};

const STATUS = {
  'New':         { fg: '#2F5B9C', bg: '#EAF0F9', dot: '#2F5B9C' },
  'In Progress': { fg: '#9F5712', bg: '#FBF0E1', dot: '#C97A24' },
  'On Hold':     { fg: '#5A4E54', bg: '#EFE9EA', dot: '#7A6D73' },
  'In Review':   { fg: '#5E45A0', bg: '#F0EAF9', dot: '#6F52B5' },
  'Done':        { fg: '#2A6A4B', bg: '#E5F0E9', dot: '#2F8259' },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function path2D(times, points, ease = Easing.easeInOutCubic) {
  const xs = points.map(p => p[0]);
  const ys = points.map(p => p[1]);
  const fx = interpolate(times, xs, ease);
  const fy = interpolate(times, ys, ease);
  return (t) => [fx(t), fy(t)];
}

function typeWriter(t, start, end, text) {
  if (t < start) return '';
  if (t >= end) return text;
  const p = (t - start) / (end - start);
  return text.slice(0, Math.floor(p * text.length + 0.0001));
}

function step(t, a, b) {
  if (t <= a) return 0;
  if (t >= b) return 1;
  return Easing.easeInOutCubic((t - a) / (b - a));
}

// ── Data ──────────────────────────────────────────────────────────────────────

const INITIAL = [
  { id: 'TK-2041', type: 'Fraud',                date: 'May 22, 2026', who: 'Sara Mendez',  status: 'In Progress' },
  { id: 'TK-2040', type: 'Forgotten card',       date: 'May 22, 2026', who: 'Luis Romero',  status: 'New' },
  { id: 'TK-2039', type: 'Amount not reflected', date: 'May 21, 2026', who: 'Sara Mendez',  status: 'On Hold' },
  { id: 'TK-2038', type: 'Robbery',              date: 'May 21, 2026', who: 'Diego Vargas', status: 'In Review' },
  { id: 'TK-2037', type: 'Fraud',                date: 'May 20, 2026', who: 'Marta Ortiz',  status: 'Done' },
  { id: 'TK-2036', type: 'Theft',                date: 'May 20, 2026', who: 'Luis Romero',  status: 'Done' },
];

const NEW_TICKET = {
  id: 'TK-2042', type: 'Theft', date: 'Jun 05, 2026', who: 'Diego Vargas', status: 'New',
};

// ── Phase boundaries ──────────────────────────────────────────────────────────

const T = {
  introEnd:         1.5,
  searchClick:      2.3,
  searchTypeStart:  2.55,
  searchTypeEnd:    3.65,
  searchFilter:     3.8,
  searchHoldEnd:    5.2,
  searchClearClick: 5.5,
  createBtnClick:   6.6,
  modalIn:          6.75,
  fieldTypeStart:   7.05,
  fieldTypeEnd:     7.65,
  fieldWhoStart:    7.85,
  fieldWhoEnd:      8.35,
  fieldStatusStart: 8.55,
  fieldStatusEnd:   8.95,
  createSubmit:     9.55,
  modalOut:         9.75,
  newRowIn:         9.95,
  editStatusClick:  11.0,
  editMenuOpen:     11.15,
  editMenuPick:     11.95,
  editApplied:      12.1,
  deleteHover:      13.6,
  deleteIconClick:  14.4,
  confirmIn:        14.55,
  confirmDelete:    15.55,
  rowOut:           15.7,
  outroStart:       17.0,
  end:              19.5,
};

// ── Cursor path ───────────────────────────────────────────────────────────────

const CURSOR_TIMES = [
  0.0, 1.0,
  T.searchClick - 0.05, T.searchClick,
  T.searchTypeEnd + 0.2,
  T.searchClearClick - 0.05, T.searchClearClick,
  T.createBtnClick - 0.05, T.createBtnClick,
  T.fieldTypeStart + 0.1, T.fieldStatusEnd + 0.1,
  T.createSubmit - 0.05, T.createSubmit,
  T.editStatusClick - 0.05, T.editStatusClick,
  T.editMenuPick - 0.05, T.editMenuPick,
  T.deleteHover,
  T.deleteIconClick - 0.05, T.deleteIconClick,
  T.confirmDelete - 0.05, T.confirmDelete,
  T.outroStart + 0.6, T.end,
];

const CURSOR_POINTS = [
  [1340, 740], [1180, 600],
  [462, 168],  [462, 168],
  [540, 168],
  [820, 168],  [820, 168],
  [1158, 96],  [1158, 96],
  [760, 282],  [760, 388],
  [918, 528],  [918, 528],
  [1070, 312], [1070, 312],
  [1070, 373], [1070, 373],
  [880, 536],
  [1200, 536], [1200, 536],
  [790, 370],  [790, 370],
  [1240, 700], [1300, 740],
];

const cursorAt = path2D(CURSOR_TIMES, CURSOR_POINTS, Easing.easeInOutCubic);

// ── Sub-components ────────────────────────────────────────────────────────────

function Cursor() {
  const t = useTime();
  const [x, y] = cursorAt(t);

  const clickTimes = [
    T.searchClick, T.searchClearClick, T.createBtnClick,
    T.fieldTypeStart, T.fieldWhoStart, T.fieldStatusStart,
    T.createSubmit, T.editStatusClick, T.editMenuPick,
    T.deleteIconClick, T.confirmDelete,
  ];
  let click = 0;
  for (const ct of clickTimes) {
    const d = t - ct;
    if (d >= 0 && d < 0.45) click = Math.max(click, 1 - d / 0.45);
  }

  return (
    <>
      {click > 0 && (
        <div style={{
          position: 'absolute', left: x - 22, top: y - 22,
          width: 44, height: 44, borderRadius: '50%',
          border: `2px solid ${TM.wine}`,
          opacity: click * 0.55,
          transform: `scale(${0.4 + (1 - click) * 1.0})`,
          pointerEvents: 'none', zIndex: 9998,
        }}/>
      )}
      <svg
        width="28" height="32" viewBox="0 0 28 32"
        style={{
          position: 'absolute', left: x, top: y,
          transform: `translate(-4px, -3px) scale(${1 - click * 0.12})`,
          filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.22))',
          pointerEvents: 'none', willChange: 'transform', zIndex: 9999,
        }}
      >
        <path
          d="M3 2 L3 24 L9 19 L13 28 L17 26 L13 17 L21 17 Z"
          fill={TM.ink} stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round"
        />
      </svg>
    </>
  );
}

function Sidebar() {
  const items = [
    { label: 'Inbox',     icon: '✉', active: false },
    { label: 'Tickets',   icon: '◧', active: true  },
    { label: 'Customers', icon: '◐', active: false },
    { label: 'Reports',   icon: '◰', active: false },
    { label: 'Settings',  icon: '◇', active: false },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, top: 0, bottom: 0, width: 220,
      background: TM.sidebar, borderRight: `1px solid ${TM.border}`,
      padding: '22px 16px', boxSizing: 'border-box',
      fontFamily: 'Inter Tight, Inter, system-ui, sans-serif',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 11,
        padding: '4px 4px 22px', borderBottom: `1px solid ${TM.border}`, marginBottom: 14,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          flexShrink: 0, overflow: 'hidden',
          background: 'linear-gradient(135deg, #b8505f, #7A1F2B)',
          display: 'grid', placeItems: 'center',
          color: '#fff', fontSize: 14, fontWeight: 700,
          letterSpacing: '0.02em',
          boxShadow: '0 1px 2px rgba(28,21,23,0.10)',
        }}>
          S
        </div>
        <div style={{ minWidth: 0, lineHeight: 1.15 }}>
          <div style={{
            fontSize: 9.5, fontWeight: 600, letterSpacing: '0.14em',
            color: TM.muted, textTransform: 'uppercase', marginBottom: 2,
          }}>Sygno</div>
          <div style={{
            fontWeight: 600, fontSize: 13, color: TM.ink,
            letterSpacing: '-0.01em', whiteSpace: 'nowrap',
          }}>Case management</div>
        </div>
      </div>

      <div style={{
        fontSize: 10, fontWeight: 600, letterSpacing: '0.12em',
        color: TM.muted, padding: '4px 8px 8px', textTransform: 'uppercase',
      }}>Workspace</div>

      {items.map((it) => (
        <div key={it.label} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 10px', borderRadius: 8, marginBottom: 2,
          background: it.active ? '#fff' : 'transparent',
          color: it.active ? TM.ink : TM.body,
          fontWeight: it.active ? 600 : 500, fontSize: 13,
          boxShadow: it.active ? '0 1px 0 rgba(28,21,23,0.04), 0 1px 2px rgba(28,21,23,0.03)' : 'none',
          border: it.active ? `1px solid ${TM.border}` : '1px solid transparent',
        }}>
          <span style={{
            width: 16, display: 'inline-block', textAlign: 'center',
            color: it.active ? TM.wine : TM.muted, fontSize: 13,
          }}>{it.icon}</span>
          <span>{it.label}</span>
          {it.label === 'Tickets' && (
            <span style={{
              marginLeft: 'auto', fontSize: 10, fontWeight: 600,
              background: TM.wineSoft, color: TM.wine,
              padding: '2px 7px', borderRadius: 10,
              fontVariantNumeric: 'tabular-nums',
            }}>24</span>
          )}
        </div>
      ))}

      <div style={{
        position: 'absolute', left: 16, right: 16, bottom: 18,
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 6px', borderTop: `1px solid ${TM.border}`, paddingTop: 14,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'linear-gradient(135deg, #b8505f, #7A1F2B)',
          color: '#fff', display: 'grid', placeItems: 'center',
          fontSize: 11, fontWeight: 600,
        }}>SM</div>
        <div style={{ fontSize: 12, lineHeight: 1.2, whiteSpace: 'nowrap', minWidth: 0 }}>
          <div style={{ color: TM.ink, fontWeight: 600 }}>Sara Mendez</div>
          <div style={{ color: TM.muted, fontSize: 11 }}>Support Lead</div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status, large = false }) {
  const s = STATUS[status];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: large ? '4px 10px' : '3px 9px', borderRadius: 999,
      background: s.bg, color: s.fg,
      fontSize: large ? 12 : 11.5, fontWeight: 600,
      lineHeight: 1, letterSpacing: '-0.005em', whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot }}/>
      {status}
    </span>
  );
}

function initials(name) {
  return name.split(' ').map(p => p[0]).slice(0, 2).join('');
}
function avatarColor(name) {
  const palette = ['#7A1F2B', '#955F33', '#36668A', '#4E6B3C', '#6F52B5', '#8E5570'];
  let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) | 0;
  return palette[Math.abs(h) % palette.length];
}

const iconBtnStyle = {
  width: 26, height: 26, borderRadius: 6,
  border: '1px solid transparent', background: 'transparent',
  display: 'grid', placeItems: 'center', cursor: 'pointer', padding: 0,
};

function Row({ ticket, height, opacity, highlight, hoverDelete, showMenu }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '120px 1fr 130px 180px 140px 64px',
      alignItems: 'center',
      height, padding: '0 22px',
      borderBottom: `1px solid ${TM.border}`,
      background: highlight
        ? `linear-gradient(90deg, ${TM.wineSoft} 0%, #FFFFFF 70%)`
        : hoverDelete ? TM.rowHover : '#FFFFFF',
      opacity,
      overflow: showMenu > 0 ? 'visible' : 'hidden',
      position: 'relative', boxSizing: 'border-box',
    }}>
      <span style={{
        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
        fontSize: 12, color: TM.body, letterSpacing: '-0.01em',
      }}>{ticket.id}</span>

      <span style={{ fontSize: 13.5, color: TM.ink, fontWeight: 500 }}>{ticket.type}</span>

      <span style={{ fontSize: 12.5, color: TM.body, fontVariantNumeric: 'tabular-nums' }}>
        {ticket.date}
      </span>

      <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        <span style={{
          width: 22, height: 22, borderRadius: '50%',
          background: avatarColor(ticket.who),
          color: '#fff', fontSize: 10, fontWeight: 600,
          display: 'grid', placeItems: 'center', flexShrink: 0,
        }}>{initials(ticket.who)}</span>
        <span style={{ fontSize: 13, color: TM.ink, whiteSpace: 'nowrap' }}>{ticket.who}</span>
      </span>

      <span style={{ position: 'relative' }}>
        <StatusBadge status={ticket.status}/>
        {showMenu > 0 && (
          <div style={{
            position: 'absolute', top: 26, left: -6,
            background: '#FFFFFF', border: `1px solid ${TM.border}`,
            borderRadius: 10, padding: 4,
            boxShadow: '0 8px 24px rgba(28,21,23,0.10), 0 2px 4px rgba(28,21,23,0.06)',
            minWidth: 140, zIndex: 5,
            opacity: showMenu,
            transform: `translateY(${(1 - showMenu) * -4}px)`,
          }}>
            {['New','In Progress','On Hold','In Review','Done'].map((s, i) => (
              <div key={s} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 8px', borderRadius: 6,
                fontSize: 12, color: TM.ink,
                background: i === 1 ? TM.wineSoft : 'transparent',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: STATUS[s].dot }}/>
                {s}
              </div>
            ))}
          </div>
        )}
      </span>

      <span style={{
        display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 4,
        opacity: hoverDelete ? 1 : 0.42,
      }}>
        <button style={iconBtnStyle}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 11l3.5-3.5L8 10l4-4M9 6h3v3"
              stroke={TM.body} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button style={{
          ...iconBtnStyle,
          background: hoverDelete ? TM.wineSoft : 'transparent',
          borderColor: hoverDelete ? TM.wine : 'transparent',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 4h10M5 4V2.5C5 2 5.4 2 6 2h2c.6 0 1 0 1 .5V4M3.5 4l.5 7c0 .5.4 1 1 1h4c.6 0 1-.5 1-1l.5-7M6 6v4M8 6v4"
              stroke={hoverDelete ? TM.wine : TM.body} strokeWidth="1.3"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </span>
    </div>
  );
}

function Field({ label, children, caret }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
        color: TM.muted, textTransform: 'uppercase', marginBottom: 6,
      }}>{label}</div>
      <div style={{
        height: 38, padding: '0 12px',
        background: '#FBF9F8', border: `1px solid ${TM.border}`,
        borderRadius: 8, display: 'flex', alignItems: 'center',
        fontSize: 13.5, color: TM.ink, position: 'relative',
      }}>
        {children || <span style={{ color: TM.muted }}>—</span>}
        {caret && (
          <span style={{
            display: 'inline-block', width: 1.5, height: 16,
            background: TM.ink, marginLeft: 2,
            animation: 'tm-caret 0.7s steps(1) infinite',
          }}/>
        )}
      </div>
    </div>
  );
}

function CreateModal({ t }) {
  if (t < T.modalIn - 0.2 || t > T.modalOut + 0.4) return null;

  const inP  = step(t, T.modalIn - 0.05, T.modalIn + 0.25);
  const outP = step(t, T.modalOut, T.modalOut + 0.3);
  const opacity = inP * (1 - outP);
  const scale = 0.96 + 0.04 * inP - 0.02 * outP;

  const typeText   = typeWriter(t, T.fieldTypeStart,   T.fieldTypeEnd,   'Theft');
  const whoText    = typeWriter(t, T.fieldWhoStart,    T.fieldWhoEnd,    'Diego Vargas');
  const statusPick = t >= T.fieldStatusStart;

  return (
    <>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(28,21,23,0.32)',
        opacity: opacity * 0.95, zIndex: 20,
      }}/>
      <div style={{
        position: 'absolute',
        left: 500, top: 158, width: 520, height: 410,
        background: '#FFFFFF', borderRadius: 14,
        border: `1px solid ${TM.border}`,
        boxShadow: '0 24px 60px rgba(28,21,23,0.25), 0 4px 12px rgba(28,21,23,0.08)',
        opacity, transform: `scale(${scale})`, transformOrigin: 'center',
        zIndex: 21,
        fontFamily: 'Inter Tight, Inter, system-ui, sans-serif',
        boxSizing: 'border-box', padding: '24px 28px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 600, color: TM.ink, letterSpacing: '-0.02em' }}>New ticket</div>
            <div style={{ fontSize: 12, color: TM.muted, marginTop: 2 }}>Open a case for a customer incident.</div>
          </div>
          <div style={{
            fontFamily: 'JetBrains Mono, ui-monospace, monospace',
            fontSize: 11, color: TM.wine, background: TM.wineSoft,
            padding: '4px 8px', borderRadius: 6, whiteSpace: 'nowrap', alignSelf: 'flex-start',
          }}>TK-2042</div>
        </div>

        <div style={{ height: 1, background: TM.border, margin: '18px 0 20px' }}/>

        <Field label="Problem type" caret={t < T.fieldTypeEnd && t >= T.fieldTypeStart}>{typeText}</Field>
        <Field label="Assigned to"  caret={t < T.fieldWhoEnd  && t >= T.fieldWhoStart}>
          {whoText && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                width: 18, height: 18, borderRadius: '50%',
                background: avatarColor('Diego Vargas'),
                color: '#fff', fontSize: 9, fontWeight: 600,
                display: 'grid', placeItems: 'center',
              }}>DV</span>
              {whoText}
            </span>
          )}
        </Field>
        <Field label="Status">
          {statusPick && <StatusBadge status="New" large/>}
        </Field>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
          <button style={{
            padding: '9px 16px', borderRadius: 8, background: '#fff', color: TM.body,
            border: `1px solid ${TM.borderStrong}`, fontSize: 13, fontWeight: 500,
            cursor: 'pointer', fontFamily: 'inherit',
          }}>Cancel</button>
          <button style={{
            padding: '9px 18px', borderRadius: 8,
            background: t >= T.createSubmit && t < T.createSubmit + 0.25 ? TM.wineDeep : TM.wine,
            color: '#fff', border: 'none', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap',
            boxShadow: '0 1px 0 rgba(0,0,0,0.04), 0 2px 6px rgba(122,31,43,0.25)',
          }}>Create ticket</button>
        </div>
      </div>
    </>
  );
}

function ConfirmDelete({ t }) {
  if (t < T.confirmIn - 0.1 || t > T.confirmDelete + 0.4) return null;
  const inP  = step(t, T.confirmIn - 0.05, T.confirmIn + 0.2);
  const outP = step(t, T.confirmDelete, T.confirmDelete + 0.3);
  const opacity = inP * (1 - outP);
  const scale = 0.95 + 0.05 * inP - 0.02 * outP;

  return (
    <>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(28,21,23,0.32)',
        opacity: opacity * 0.95, zIndex: 20,
      }}/>
      <div style={{
        position: 'absolute',
        left: 470, top: 250, width: 380, height: 210,
        background: '#FFFFFF', borderRadius: 14,
        border: `1px solid ${TM.border}`,
        boxShadow: '0 24px 60px rgba(28,21,23,0.25)',
        opacity, transform: `scale(${scale})`, transformOrigin: 'center',
        zIndex: 21, boxSizing: 'border-box', padding: '22px 24px',
        fontFamily: 'Inter Tight, Inter, system-ui, sans-serif',
      }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: TM.wineSoft, color: TM.wine,
            display: 'grid', placeItems: 'center', flexShrink: 0,
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 5h12M6 5V3.5C6 3 6.4 3 7 3h4c.6 0 1 0 1 .5V5M4.5 5l.7 9c0 .6.5 1 1 1h5.6c.6 0 1-.4 1-1l.7-9M8 7v6M10 7v6"
                stroke={TM.wine} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: TM.ink, letterSpacing: '-0.01em' }}>
              Delete ticket TK-2036?
            </div>
            <div style={{ fontSize: 12.5, color: TM.body, marginTop: 6, lineHeight: 1.5 }}>
              This case will be removed from the active queue. Audit history is preserved for 90 days.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
          <button style={{
            padding: '8px 14px', borderRadius: 8, background: '#fff', color: TM.body,
            border: `1px solid ${TM.borderStrong}`, fontSize: 12.5, fontWeight: 500, fontFamily: 'inherit',
          }}>Cancel</button>
          <button style={{
            padding: '8px 16px', borderRadius: 8,
            background: t >= T.confirmDelete && t < T.confirmDelete + 0.25 ? TM.wineDeep : TM.wine,
            color: '#fff', border: 'none', fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit',
            whiteSpace: 'nowrap', boxShadow: '0 2px 6px rgba(122,31,43,0.25)',
          }}>Delete ticket</button>
        </div>
      </div>
    </>
  );
}

function PhaseCaption() {
  const t = useTime();
  const phases = [
    { from: T.introEnd,       to: T.searchClick - 0.1,    label: 'Ticket queue' },
    { from: T.searchClick,    to: T.searchClearClick,     label: 'Search'       },
    { from: T.createBtnClick, to: T.newRowIn + 0.6,       label: 'Create'       },
    { from: T.editStatusClick,to: T.editApplied + 0.6,    label: 'Edit'         },
    { from: T.deleteIconClick,to: T.rowOut + 0.6,         label: 'Delete'       },
  ];
  const active = phases.find(p => t >= p.from && t <= p.to);
  return (
    <div style={{
      position: 'absolute', left: 240, bottom: 16,
      display: 'flex', alignItems: 'center', gap: 8,
      fontFamily: 'JetBrains Mono, ui-monospace, monospace',
      fontSize: 10.5, letterSpacing: '0.12em',
      color: TM.muted, textTransform: 'uppercase',
      pointerEvents: 'none', whiteSpace: 'nowrap',
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: active ? TM.wine : 'transparent', transition: 'background 200ms',
      }}/>
      <span style={{ opacity: active ? 1 : 0.4 }}>{active ? active.label : '—'}</span>
    </div>
  );
}

// ── Main scene ────────────────────────────────────────────────────────────────

function TicketScene() {
  const t = useTime();

  const searchVal = (() => {
    if (t < T.searchTypeStart) return '';
    if (t >= T.searchClearClick) return '';
    return typeWriter(t, T.searchTypeStart, T.searchTypeEnd, 'Fraud');
  })();

  const filtering = t >= T.searchFilter && t < T.searchClearClick;
  const newRowAdded = t >= T.newRowIn;
  const editApplied = t >= T.editApplied;
  const deleted = t >= T.rowOut;

  const editMenuP = (() => {
    if (t < T.editMenuOpen - 0.05) return 0;
    if (t > T.editMenuPick + 0.05) return 0;
    return step(t, T.editMenuOpen - 0.05, T.editMenuOpen + 0.15) *
           (1 - step(t, T.editMenuPick, T.editMenuPick + 0.15));
  })();

  const rows = React.useMemo(() => {
    const base = INITIAL.map(r => ({ ...r }));
    if (editApplied) {
      const r = base.find(x => x.id === 'TK-2040');
      if (r) r.status = 'In Progress';
    }
    return newRowAdded ? [NEW_TICKET, ...base] : base;
  }, [editApplied, newRowAdded]);

  const matches = (r) => !filtering || r.type.toLowerCase().includes('fraud');

  const newRowP     = step(t, T.newRowIn - 0.05, T.newRowIn + 0.45);
  const deletedP    = step(t, T.rowOut - 0.05, T.rowOut + 0.45);
  const filterCollapseP = (() => {
    if (t < T.searchFilter) return 0;
    if (t >= T.searchClearClick) return 0;
    if (t < T.searchClearClick - 0.3) return 1;
    return 1 - step(t, T.searchClearClick - 0.3, T.searchClearClick);
  })();

  const introP = (i) => step(t, 0.45 + i * 0.08, 0.85 + i * 0.08);

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: TM.bg,
      fontFamily: 'Inter Tight, Inter, system-ui, sans-serif',
      color: TM.ink,
    }}>
      <Sidebar/>

      <div style={{
        position: 'absolute', left: 220, top: 0, right: 0, bottom: 0,
        padding: '28px 36px 0', boxSizing: 'border-box',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
              color: TM.muted, textTransform: 'uppercase', marginBottom: 4, whiteSpace: 'nowrap',
            }}>Support · Cards & Payments</div>
            <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.025em', color: TM.ink }}>Tickets</div>
          </div>
          <button style={{
            padding: '10px 16px', borderRadius: 9,
            background: t >= T.createBtnClick && t < T.createBtnClick + 0.25 ? TM.wineDeep : TM.wine,
            color: '#fff', border: 'none', fontSize: 13, fontWeight: 600, fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', gap: 8,
            boxShadow: '0 1px 0 rgba(0,0,0,0.04), 0 2px 8px rgba(122,31,43,0.22)',
            cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
          }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2v8M2 6h8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            New ticket
          </button>
        </div>

        {/* Search bar */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 14, alignItems: 'center' }}>
          <div style={{
            position: 'relative', flex: '0 0 380px', height: 38,
            background: '#FFFFFF',
            border: `1px solid ${t >= T.searchClick - 0.1 && t < T.searchClearClick ? TM.wine : TM.border}`,
            borderRadius: 9, display: 'flex', alignItems: 'center', padding: '0 12px',
            boxShadow: t >= T.searchClick - 0.1 && t < T.searchClearClick
              ? `0 0 0 4px ${TM.wineRing}` : 'none',
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginRight: 8, flexShrink: 0 }}>
              <circle cx="6" cy="6" r="4" stroke={TM.muted} strokeWidth="1.4"/>
              <path d="M9 9l3 3" stroke={TM.muted} strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            <input
              readOnly value={searchVal}
              placeholder="Search by type, ID, or assignee…"
              style={{
                border: 'none', outline: 'none', background: 'transparent',
                fontSize: 13, color: TM.ink, fontFamily: 'inherit', flex: 1, padding: 0,
              }}
            />
            {t >= T.searchTypeStart && t < T.searchTypeEnd && (
              <span style={{
                width: 1.5, height: 14, background: TM.ink,
                marginLeft: -2, marginRight: 6,
                animation: 'tm-caret 0.7s steps(1) infinite',
              }}/>
            )}
            {searchVal && (
              <button style={{
                width: 18, height: 18, borderRadius: '50%',
                background: TM.borderStrong, border: 'none',
                color: '#fff', fontSize: 10, lineHeight: 1,
                display: 'grid', placeItems: 'center', cursor: 'pointer',
              }}>
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>

          {['All status', 'This week', 'Assignee'].map((chip) => (
            <div key={chip} style={{
              padding: '7px 12px', borderRadius: 8, background: '#FFFFFF',
              border: `1px solid ${TM.border}`, fontSize: 12, color: TM.body, fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              {chip}
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <path d="M1.5 3l3 3 3-3" stroke={TM.muted} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          ))}

          <div style={{ flex: 1 }}/>
          <div style={{ fontSize: 11.5, color: TM.muted, fontVariantNumeric: 'tabular-nums' }}>
            {(() => {
              const total = rows.filter(r => matches(r) && !(deleted && r.id === 'TK-2036')).length;
              return `${total} of ${INITIAL.length + (newRowAdded ? 1 : 0)} tickets`;
            })()}
          </div>
        </div>

        {/* Table */}
        <div style={{
          background: '#FFFFFF', border: `1px solid ${TM.border}`, borderRadius: 12,
          overflow: 'hidden', boxShadow: '0 1px 0 rgba(28,21,23,0.02), 0 6px 18px rgba(28,21,23,0.04)',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '120px 1fr 130px 180px 140px 64px',
            alignItems: 'center', height: 40, padding: '0 22px',
            background: '#FBF8F7', borderBottom: `1px solid ${TM.border}`,
            fontSize: 10.5, fontWeight: 600, letterSpacing: '0.08em',
            color: TM.muted, textTransform: 'uppercase',
          }}>
            <span>Ticket ID</span>
            <span>Problem type</span>
            <span>Date</span>
            <span>Assignee</span>
            <span>Status</span>
            <span/>
          </div>

          {rows.map((r, idx) => {
            const isNewRow    = r.id === NEW_TICKET.id;
            const isDeleting  = r.id === 'TK-2036';
            const isEditing   = r.id === 'TK-2040';

            const introA = (!isNewRow && t < T.searchClick) ? introP(idx) : 1;
            const filterA = matches(r) ? 1 : (1 - filterCollapseP);

            let height = 56;
            let opacity = introA * filterA;
            let highlight = false;

            if (isNewRow) {
              height = 56 * newRowP;
              opacity = newRowP;
              const hl = 1 - step(t, T.newRowIn + 0.6, T.newRowIn + 1.8);
              highlight = hl > 0.05 ? hl : false;
            }

            if (!matches(r)) height = 56 * (1 - filterCollapseP);

            if (isDeleting && t >= T.rowOut - 0.05) {
              height = 56 * (1 - deletedP);
              opacity = (1 - deletedP) * filterA;
            }

            const hoverDelete = isDeleting && t >= T.deleteHover && t < T.confirmDelete + 0.5;
            const showMenu    = isEditing ? editMenuP : 0;

            return (
              <div key={r.id} style={{
                position: 'relative',
                overflow: showMenu > 0 ? 'visible' : 'hidden',
                zIndex: showMenu > 0 ? 5 : 1,
              }}>
                <Row
                  ticket={r} height={height} opacity={opacity}
                  highlight={highlight} hoverDelete={hoverDelete} showMenu={showMenu}
                />
                {isEditing && t >= T.editApplied && t < T.editApplied + 0.8 && (
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: `linear-gradient(90deg, transparent, ${TM.wineSoft} 70%, transparent)`,
                    opacity: (1 - step(t, T.editApplied, T.editApplied + 0.8)) * 0.7,
                    pointerEvents: 'none',
                  }}/>
                )}
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 4px 0', fontSize: 11.5, color: TM.muted,
        }}>
          <span>Showing tickets · sorted by most recent</span>
          <span style={{ display: 'flex', gap: 4 }}>
            <span style={{ padding: '3px 8px', borderRadius: 5, border: `1px solid ${TM.border}` }}>‹</span>
            <span style={{ padding: '3px 8px', borderRadius: 5, background: TM.wineSoft, color: TM.wine, fontWeight: 600 }}>1</span>
            <span style={{ padding: '3px 8px', borderRadius: 5 }}>2</span>
            <span style={{ padding: '3px 8px', borderRadius: 5 }}>3</span>
            <span style={{ padding: '3px 8px', borderRadius: 5, border: `1px solid ${TM.border}` }}>›</span>
          </span>
        </div>
      </div>

      <CreateModal t={t}/>
      <ConfirmDelete t={t}/>
      <PhaseCaption/>
      <Cursor/>
    </div>
  );
}

// ── Public component ──────────────────────────────────────────────────────────
export default function TicketManagerDemo({
  showControls = true,
  loop = true,
  autoplay = true,
  persistKey = 'folioTicketDemo',
} = {}) {
  return (
    <Stage
      width={STAGE_W}
      height={STAGE_H}
      duration={T.end}
      background={TM.bg}
      persistKey={persistKey}
      showControls={showControls}
      loop={loop}
      autoplay={autoplay}
    >
      <TicketScene/>
    </Stage>
  );
}

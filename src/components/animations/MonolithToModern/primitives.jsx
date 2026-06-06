// Scene-level primitives: header/progress chrome, code window, feedback toast.
import React, { useEffect } from 'react';
import { useTime, clamp } from '../animations.jsx';
import { PALETTE, MONO, SANS } from './constants';

/** Updates root [data-screen-label] each second for review comments. */
export function TimeLabel({ targetSelector = '#video-root' }) {
  const t = useTime();
  const sec = Math.floor(t);
  useEffect(() => {
    const el = document.querySelector(targetSelector);
    if (el) el.setAttribute('data-screen-label', `${String(sec).padStart(2,'0')}s`);
  }, [sec, targetSelector]);
  return null;
}

/** Top-left step counter — shows current phase based on `steps[].start`. */
export function StepHeader({ steps, title = 'Monolith → Modern' }) {
  const t = useTime();
  let active = steps[0];
  for (const s of steps) if (t >= s.start) active = s;

  return (
    <div style={{
      position: 'absolute', top: 48, left: 64,
      display: 'flex', alignItems: 'baseline', gap: 18,
      fontFamily: MONO, color: PALETTE.inkMid,
    }}>
      <div style={{ fontSize: 14, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
        {title}
      </div>
      <div style={{ width: 1, height: 16, background: PALETTE.inkDim, opacity: 0.5 }} />
      <div style={{ fontSize: 14, letterSpacing: '0.18em', color: PALETTE.ink }}>
        {active.id} / {String(steps.length).padStart(2,'0')}
      </div>
      <div style={{ fontSize: 14, color: PALETTE.terra, letterSpacing: '0.04em' }}>
        {active.label}
      </div>
    </div>
  );
}

/** Bottom-left timeline dots. */
export function ProgressDots({ steps }) {
  const t = useTime();
  return (
    <div style={{
      position: 'absolute', bottom: 48, left: 64,
      display: 'flex', alignItems: 'center', gap: 10,
      fontFamily: MONO,
    }}>
      {steps.map((s, i) => {
        const active = t >= s.start && (i === steps.length - 1 || t < steps[i + 1].start);
        const past = t >= (steps[i + 1]?.start ?? Infinity);
        const w = active ? 36 : 8;
        const c = active ? PALETTE.terra : past ? PALETTE.ink : PALETTE.inkDim;
        return (
          <div key={s.id} style={{
            width: w, height: 4, borderRadius: 2,
            background: c, opacity: active || past ? 1 : 0.35,
            transition: 'width 400ms cubic-bezier(.4,0,.2,1), background 300ms',
          }} />
        );
      })}
    </div>
  );
}

/** Dark code editor window with traffic lights + syntax-highlighted tokens. */
export function CodeWindow({
  x, y, width = 560, height,
  title = '', lines = [], language = 'java',
  scale = 1, style,
}) {
  const lineH = 26;
  const pad = 22;
  const h = height ?? pad * 2 + 36 + lines.length * lineH;
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width, height: h,
      background: PALETTE.panel,
      border: `1px solid ${PALETTE.panelLine}`,
      borderRadius: 12,
      transform: `scale(${scale})`, transformOrigin: 'top left',
      boxShadow: '0 24px 60px rgba(14,26,43,0.25)',
      fontFamily: MONO, overflow: 'hidden',
      ...style,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '12px 16px',
        borderBottom: `1px solid ${PALETTE.panelLine}`,
      }}>
        <span style={{ width: 10, height: 10, borderRadius: 10, background: '#ff5f56' }}/>
        <span style={{ width: 10, height: 10, borderRadius: 10, background: '#ffbd2e' }}/>
        <span style={{ width: 10, height: 10, borderRadius: 10, background: '#27c93f' }}/>
        <span style={{ marginLeft: 12, fontSize: 12, color: '#7d8a9a', letterSpacing: '0.04em' }}>
          {title}
        </span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: '#5b6a7d', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          {language}
        </span>
      </div>
      <div style={{ padding: `${pad}px 24px`, fontSize: 15, lineHeight: `${lineH}px`, color: '#d6dde6' }}>
        {lines.map((ln, i) => {
          const tokens = typeof ln === 'string' ? [{ text: ln }] : ln.tokens;
          return (
            <div key={i} style={{ display: 'flex', whiteSpace: 'pre' }}>
              <span style={{ width: 24, color: '#3f526c', userSelect: 'none' }}>
                {String(i + 1).padStart(2, ' ')}
              </span>
              <span>
                {tokens.map((tk, j) => (
                  <span key={j} style={{ color: tk.color || '#d6dde6' }}>{tk.text}</span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Feedback toast — appears alongside transformations to list wins. */
export function FeedbackToast({ x, y, title, items, accent = PALETTE.mint }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      background: PALETTE.cream,
      border: `1px solid rgba(22,33,46,0.08)`,
      borderLeft: `3px solid ${accent}`,
      borderRadius: 8,
      padding: '14px 18px',
      minWidth: 260,
      boxShadow: '0 12px 32px rgba(14,26,43,0.12)',
      fontFamily: SANS,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        fontSize: 11, color: accent, fontWeight: 700,
        letterSpacing: '0.14em', textTransform: 'uppercase',
        marginBottom: 8,
      }}>
        <svg width="12" height="12" viewBox="0 0 12 12">
          <path d="M2 6 L5 9 L10 3" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {items.map((it, i) => (
          <div key={i} style={{
            fontFamily: MONO, fontSize: 13, color: PALETTE.ink,
            lineHeight: 1.4, whiteSpace: 'nowrap',
          }}>
            <span style={{ color: accent, marginRight: 8 }}>+</span>
            <span>{it}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Animated arrow used between paired before/after panels. */
export function MorphArrow({ x, y, length = 160, thickness = 4, color = PALETTE.terra, progress = 1, label }) {
  const drawW = length * clamp(progress, 0, 1);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: length, height: 60 }}>
      <svg width={length} height={60} viewBox={`0 0 ${length} 60`}>
        <line x1="0" y1="30" x2={drawW - 14} y2="30"
              stroke={color} strokeWidth={thickness} strokeLinecap="round" />
        <polygon
          points={`${drawW - 18},22 ${drawW},30 ${drawW - 18},38`}
          fill={color}
          opacity={progress > 0.9 ? 1 : 0}
          style={{ transition: 'opacity 200ms' }}
        />
      </svg>
      {label && (
        <div style={{
          position: 'absolute', left: 0, right: 0, top: -4,
          textAlign: 'center',
          fontFamily: MONO, fontSize: 12,
          color, letterSpacing: '0.14em', textTransform: 'uppercase',
          opacity: progress,
        }}>{label}</div>
      )}
    </div>
  );
}

/** Pill badge used for version tags like "Java 8". */
export function VersionTag({ x, y, label, accent = PALETTE.ink, bg = PALETTE.cream, size = 'md' }) {
  const padY = size === 'lg' ? 10 : 6;
  const padX = size === 'lg' ? 18 : 12;
  const fs = size === 'lg' ? 18 : 13;
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      padding: `${padY}px ${padX}px`,
      background: bg, color: accent,
      border: `1.5px solid ${accent}`,
      borderRadius: 999,
      fontFamily: MONO, fontSize: fs, fontWeight: 700,
      letterSpacing: '0.06em', whiteSpace: 'nowrap',
    }}>{label}</div>
  );
}

/** Dotted-grid backdrop drifting slowly with the playhead. */
export function BackdropGrid() {
  const t = useTime();
  const offset = (t * 6) % 40;
  return (
    <div style={{
      position: 'absolute', inset: 0,
      backgroundImage:
        `radial-gradient(circle at center, rgba(22,33,46,0.10) 1px, transparent 1.5px)`,
      backgroundSize: '40px 40px',
      backgroundPosition: `${offset}px ${offset * 0.4}px`,
      pointerEvents: 'none',
    }} />
  );
}

// scenes.jsx — 30-second Technical Lead narrative animation
import React, { useEffect } from 'react';
import {
  Sprite, useTime, useSprite,
  Easing, animate, clamp,
} from '../animations.jsx';
import { Person, DocCard, ROLE_COLORS, TEAM } from './characters.jsx';

// Beats:
//   0.0-3.0  S1 Title + TL appears
//   3.0-6.5  S2 Business hands off requirements
//   6.5-11.5 S3 Team assembles + TL distributes tasks
//   11.5-15  S4 Blockers appear → TL unblocks
//   15-20    S4.5 TL ships code alongside the team
//   20-30    S5 Delivery + company-value chart

const STAGE_W = 1920;
const STAGE_H = 1080;

const TL_X = 960;
const TL_Y = 520;

const TEAM_Y = 880;
const TEAM_X0 = 280;
const TEAM_X1 = 1640;
const TEAM_POS = TEAM.map((_, i) => ({
  x: TEAM_X0 + (TEAM_X1 - TEAM_X0) * (i / (TEAM.length - 1)),
  y: TEAM_Y,
}));

const BIZ_POS = [
  { x: 280, y: 380 },
  { x: 430, y: 380 },
];

function Background() {
  const t = useTime();
  const drift = Math.sin(t * 0.2) * 6;
  return (
    <>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 35%, #fbf8f1 0%, #f1ece1 60%, #e7e0d1 100%)',
      }}/>
      <div style={{
        position: 'absolute', inset: -20,
        backgroundImage: 'radial-gradient(circle, rgba(31,26,20,0.06) 1.4px, transparent 1.4px)',
        backgroundSize: '48px 48px',
        transform: `translate(${drift}px, ${drift * 0.6}px)`,
        opacity: 0.7,
      }}/>
      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        top: TEAM_Y + 8,
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(31,26,20,0.15) 30%, rgba(31,26,20,0.15) 70%, transparent)',
      }}/>
    </>
  );
}

function Caption({ start, end, text, sub, y = 110 }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const inT = Easing.easeOutCubic(clamp(localTime / 0.4, 0, 1));
        const outStart = duration - 0.35;
        const outT = localTime > outStart ? Easing.easeInCubic(clamp((localTime - outStart) / 0.35, 0, 1)) : 0;
        const opacity = inT * (1 - outT);
        const ty = (1 - inT) * 18 - outT * 10;
        return (
          <div style={{
            position: 'absolute',
            left: 0, right: 0, top: y,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            transform: `translateY(${ty}px)`,
            opacity,
          }}>
            <div style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: '0.32em',
              color: '#a8492a',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}>{sub}</div>
            <div style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: '#1f1a14',
              textAlign: 'center',
            }}>{text}</div>
          </div>
        );
      }}
    </Sprite>
  );
}

function Scene1() {
  return (
    <Sprite start={0} end={3.2}>
      {({ localTime }) => {
        const tlY = animate({ from: TL_Y + 240, to: TL_Y, start: 1.2, end: 2.1, ease: Easing.easeOutCubic })(localTime);
        const tlOpacity = animate({ from: 0, to: 1, start: 1.2, end: 1.9 })(localTime);
        const bob = Math.sin((localTime - 2.1) * 2.2) * 6 * clamp((localTime - 2.1) / 0.4, 0, 1);
        return (
          <Person x={TL_X} y={tlY + bob} role="TL" scale={2.6} opacity={tlOpacity} highlight />
        );
      }}
    </Sprite>
  );
}

function Scene2() {
  return (
    <Sprite start={2.8} end={6.6}>
      {({ localTime }) => {
        const bizOpacity = animate({ from: 0, to: 1, start: 0.2, end: 0.9 })(localTime);
        const bizX = animate({ from: -120, to: 0, start: 0.2, end: 0.9, ease: Easing.easeOutCubic })(localTime);
        const bizOut = animate({ from: 0, to: 1, start: 3.0, end: 3.7 })(localTime);
        const bizVisible = bizOpacity * (1 - bizOut);
        const labelOpacity = animate({ from: 0, to: 1, start: 0.4, end: 1.0 })(localTime) * (1 - bizOut);

        const docs = [
          { label: 'SPEC',  start: 1.2, end: 2.2 },
          { label: 'BRIEF', start: 1.5, end: 2.5 },
          { label: 'GOALS', start: 1.8, end: 2.8 },
        ];

        return (
          <>
            <div style={{
              position: 'absolute',
              left: 200, top: 260,
              opacity: labelOpacity,
              transform: `translateX(${bizX}px)`,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.28em',
              color: '#403c34',
              textTransform: 'uppercase',
            }}>Business · Product</div>

            {BIZ_POS.map((p, i) => (
              <div key={i} style={{ transform: `translateX(${bizX}px)`, position: 'absolute', inset: 0 }}>
                <Person x={p.x} y={p.y + 120} role="BIZ" scale={1.4} opacity={bizVisible} />
              </div>
            ))}

            <Sprite start={3.8} end={5.8}>
              {({ localTime: lt2, duration: d2 }) => {
                const op = Math.min(lt2 / 0.4, 1) * Math.max(0, 1 - Math.max(0, lt2 - (d2 - 0.4)) / 0.4);
                return (
                  <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width={STAGE_W} height={STAGE_H}>
                    <defs>
                      <marker id="tl-arrowReq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                        <path d="M0,0 L10,5 L0,10 z" fill="#a8492a" />
                      </marker>
                    </defs>
                    <path
                      d={`M 520 360 Q 700 320 ${TL_X - 90} 430`}
                      stroke="#a8492a"
                      strokeWidth="3"
                      strokeDasharray="8 8"
                      fill="none"
                      markerEnd="url(#tl-arrowReq)"
                      opacity={op}
                    />
                  </svg>
                );
              }}
            </Sprite>

            {docs.map((d, i) => (
              <Sprite key={i} start={2.8 + d.start} end={2.8 + d.end + 0.2}>
                {({ localTime: lt }) => {
                  const total = d.end - d.start;
                  const t = clamp(lt / total, 0, 1);
                  const e = Easing.easeInOutCubic(t);
                  const fromX = 500 + i * 12, fromY = 460;
                  const toX = TL_X - 80, toY = 380;
                  const cx = (fromX + toX) / 2;
                  const cy = Math.min(fromY, toY) - 120;
                  const bx = (1 - e) ** 2 * fromX + 2 * (1 - e) * e * cx + e ** 2 * toX;
                  const by = (1 - e) ** 2 * fromY + 2 * (1 - e) * e * cy + e ** 2 * toY;
                  const rot = -12 + 24 * e + i * 4 - 6;
                  const opacity = clamp(t / 0.15, 0, 1) * (lt > d.end - d.start ? clamp(1 - (lt - (d.end - d.start)) / 0.2, 0, 1) : 1);
                  return <DocCard x={bx} y={by} label={d.label} color="#fef6e8" accent="#a8492a" rotate={rot} scale={1.6} opacity={opacity} />;
                }}
              </Sprite>
            ))}

            <Person x={TL_X} y={TL_Y} role="TL" scale={2.6} highlight />
          </>
        );
      }}
    </Sprite>
  );
}

function Scene3() {
  return (
    <Sprite start={6.3} end={11.6}>
      {({ localTime }) => {
        return (
          <>
            <Person x={TL_X} y={TL_Y} role="TL" scale={2.3} highlight />

            {TEAM.map((m, i) => {
              const popStart = 0.1 + i * 0.06;
              const popEnd = popStart + 0.5;
              const popT = Easing.easeOutBack(clamp((localTime - popStart) / (popEnd - popStart), 0, 1));
              const opacity = clamp((localTime - popStart) / 0.3, 0, 1);
              const dy = (1 - popT) * 100;
              const pos = TEAM_POS[i];
              const taskStart = 1.6 + i * 0.22;
              const taskShown = localTime > taskStart + 0.6;
              const labels = { SM: 'SPRINT', BE: 'API', FE: 'UI', QA: 'TESTS', DO: 'CI/CD' };

              return (
                <div key={m.id} style={{ position: 'absolute', inset: 0, opacity }}>
                  <Person
                    x={pos.x}
                    y={pos.y - dy}
                    role={m.role}
                    scale={1.25}
                    showLabel={localTime > 0.9 && localTime < 5.0}
                    taskBadge={taskShown ? labels[m.role] : null}
                  />
                </div>
              );
            })}

            {TEAM.map((m, i) => {
              const taskStart = 1.5 + i * 0.22;
              const taskEnd = taskStart + 0.7;
              return (
                <Sprite key={m.id + '-card'} start={6.3 + taskStart} end={6.3 + taskEnd + 0.1}>
                  {({ localTime: lt }) => {
                    const total = 0.7;
                    const t = clamp(lt / total, 0, 1);
                    const e = Easing.easeInCubic(t);
                    const fromX = TL_X, fromY = TL_Y - 100;
                    const toX = TEAM_POS[i].x, toY = TEAM_POS[i].y - 120;
                    const cx = (fromX + toX) / 2;
                    const cy = Math.min(fromY, toY) - 80;
                    const bx = (1 - e) ** 2 * fromX + 2 * (1 - e) * e * cx + e ** 2 * toX;
                    const by = (1 - e) ** 2 * fromY + 2 * (1 - e) * e * cy + e ** 2 * toY;
                    const rot = -20 + 40 * t;
                    const opacity = clamp(t / 0.1, 0, 1) * clamp((1 - t) / 0.15, 0, 1);
                    const labels = { SM: 'SM', BE: 'API', FE: 'UI', QA: 'QA', DO: 'OPS' };
                    const c = ROLE_COLORS[m.role];
                    return <DocCard x={bx} y={by} label={labels[m.role]} color={c.head} accent={c.accent} rotate={rot} scale={1.2} opacity={opacity} />;
                  }}
                </Sprite>
              );
            })}

            <Sprite start={7.2} end={8.1}>
              {({ localTime: lt, duration: d }) => {
                const t = lt / d;
                const op = Math.sin(t * Math.PI) * 0.35;
                return (
                  <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width={STAGE_W} height={STAGE_H}>
                    {TEAM_POS.map((p, i) => (
                      <line key={i}
                        x1={TL_X} y1={TL_Y - 60}
                        x2={p.x} y2={p.y - 60}
                        stroke="#d97757"
                        strokeWidth="2"
                        strokeDasharray="4 6"
                        opacity={op}
                      />
                    ))}
                  </svg>
                );
              }}
            </Sprite>
          </>
        );
      }}
    </Sprite>
  );
}

const BLOCKED_IDX = [2, 5, 8];

function Scene4() {
  return (
    <Sprite start={11.4} end={15.1}>
      {({ localTime }) => {
        return (
          <>
            <Person x={TL_X} y={TL_Y} role="TL" scale={2.3} highlight />

            {TEAM.map((m, i) => {
              const pos = TEAM_POS[i];
              const blocked = BLOCKED_IDX.includes(i);
              const taskLabels = { SM: 'SPRINT', BE: 'API', FE: 'UI', QA: 'TESTS', DO: 'CI/CD' };
              const resolveTimes = { 2: 1.6, 5: 2.1, 8: 2.6 };
              const resolveT = resolveTimes[i];
              const blockerShown = blocked && localTime > 0.2 && localTime < resolveT;
              const delivered = blocked && localTime >= resolveT && localTime < resolveT + 1.3;
              const shake = blockerShown ? Math.sin(localTime * 24) * 2 : 0;

              return (
                <div key={m.id} style={{ position: 'absolute', inset: 0 }}>
                  <Person
                    x={pos.x + shake}
                    y={pos.y}
                    role={m.role}
                    scale={1.25}
                    blocker={blockerShown}
                    delivered={delivered}
                    taskBadge={!blockerShown && !delivered ? taskLabels[m.role] : null}
                  />
                </div>
              );
            })}

            <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width={STAGE_W} height={STAGE_H}>
              {BLOCKED_IDX.map((i) => {
                const resolveTimes = { 2: 1.6, 5: 2.1, 8: 2.6 };
                const t0 = resolveTimes[i] - 0.6;
                const t1 = resolveTimes[i];
                const lt = localTime;
                if (lt < t0 || lt > t1 + 0.2) return null;
                const tp = clamp((lt - t0) / (t1 - t0), 0, 1);
                const pos = TEAM_POS[i];
                const x1 = TL_X, y1 = TL_Y - 90;
                const x2 = pos.x, y2 = pos.y - 90;
                const dx = x2 - x1, dy = y2 - y1;
                const cx = x1 + dx * tp;
                const cy = y1 + dy * tp;
                return (
                  <g key={i}>
                    <line x1={x1} y1={y1} x2={cx} y2={cy}
                      stroke="#5ba36f" strokeWidth="4" strokeLinecap="round" opacity={0.85} />
                    <circle cx={cx} cy={cy} r={10} fill="#5ba36f" opacity={1 - tp * 0.4} />
                  </g>
                );
              })}
            </svg>
          </>
        );
      }}
    </Sprite>
  );
}

function Scene4_5() {
  return (
    <Sprite start={14.9} end={19.9}>
      {({ localTime }) => {
        const taskLabels = { SM: 'SPRINT', BE: 'API', FE: 'UI', QA: 'TESTS', DO: 'CI/CD' };
        const tlX = animate({ from: TL_X, to: TL_X - 220, start: 0.0, end: 0.7, ease: Easing.easeInOutCubic })(localTime);
        const editorIn = animate({ from: 0, to: 1, start: 0.2, end: 0.9, ease: Easing.easeOutBack })(localTime);
        const editorTx = (1 - editorIn) * 80;
        const editorOpacity = clamp(editorIn, 0, 1);
        const exitT = animate({ from: 0, to: 1, start: 4.5, end: 5.0 })(localTime);

        return (
          <>
            {TEAM.map((m, i) => {
              const pos = TEAM_POS[i];
              return (
                <Person
                  key={m.id}
                  x={pos.x}
                  y={pos.y}
                  role={m.role}
                  scale={1.25}
                  opacity={0.78}
                  taskBadge={taskLabels[m.role]}
                />
              );
            })}

            <Person x={tlX} y={TL_Y} role="TL" scale={2.3} highlight />

            <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width={STAGE_W} height={STAGE_H}>
              <path
                d={`M ${tlX + 70} ${TL_Y - 100} Q ${tlX + 180} ${TL_Y - 160} 1100 ${380}`}
                stroke="#d97757"
                strokeWidth="3"
                strokeDasharray="6 8"
                fill="none"
                opacity={editorOpacity * 0.55 * (1 - exitT)}
              />
            </svg>

            <div style={{
              position: 'absolute',
              left: 1080, top: 200,
              width: 760, height: 560,
              transform: `translateX(${editorTx}px) scale(${0.92 + editorIn * 0.08})`,
              transformOrigin: 'center',
              opacity: editorOpacity * (1 - exitT),
            }}>
              <CodeEditor lt={localTime} />
            </div>
          </>
        );
      }}
    </Sprite>
  );
}

function CodeEditor({ lt }) {
  const lines = [
    { t: 0.7,  indent: 0, tokens: [['kw', 'export '], ['kw', 'async function '], ['fn', 'rebalance'], ['p', '(team'], ['p', ': Roster) {'] ] },
    { t: 1.1,  indent: 1, tokens: [['kw', 'const '], ['v', 'load'], ['p', ' = '], ['fn', 'capacity'], ['p', '(team);'] ] },
    { t: 1.5,  indent: 1, tokens: [['kw', 'const '], ['v', 'plan'], ['p', ' = '], ['kw', 'await '], ['fn', 'distribute'], ['p', '(load);'] ] },
    { t: 1.9,  indent: 1, tokens: [['kw', 'if '], ['p', '(plan.'], ['v', 'blocked'], ['p', '.length) {'] ] },
    { t: 2.3,  indent: 2, tokens: [['kw', 'await '], ['fn', 'unblock'], ['p', '(plan.'], ['v', 'blocked'], ['p', ');'] ] },
    { t: 2.7,  indent: 1, tokens: [['p', '}'] ] },
    { t: 3.0,  indent: 1, tokens: [['kw', 'return '], ['fn', 'ship'], ['p', '(plan);'] ] },
    { t: 3.3,  indent: 0, tokens: [['p', '}'] ] },
  ];

  const ciStart = 3.7;
  const ciCheck = lt > ciStart + 0.4;
  const ciPulse = lt > ciStart && lt < ciStart + 0.4;

  return (
    <div style={{
      width: '100%', height: '100%',
      background: '#1b1714',
      borderRadius: 14,
      boxShadow: '0 30px 80px rgba(31,26,20,0.35), 0 0 0 1px rgba(255,255,255,0.05) inset',
      overflow: 'hidden',
      fontFamily: 'JetBrains Mono, ui-monospace, monospace',
      color: '#e8e2d6',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        height: 44,
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 16px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: '#13100e',
      }}>
        <div style={{ display: 'flex', gap: 7 }}>
          <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#ff5f57' }}/>
          <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#febc2e' }}/>
          <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#28c840' }}/>
        </div>
        <div style={{ marginLeft: 18, fontSize: 14, color: '#a8a195', letterSpacing: '0.04em' }}>lib / scheduler.ts</div>
        <div style={{ flex: 1 }}/>
        <div style={{ fontSize: 11, color: '#a8492a', letterSpacing: '0.18em', fontWeight: 700 }}>● TL · main</div>
      </div>

      <div style={{
        flex: 1,
        padding: '20px 22px 16px 22px',
        fontSize: 22,
        lineHeight: 1.55,
        position: 'relative',
      }}>
        {lines.map((ln, i) => {
          if (lt < ln.t) return null;
          const fresh = lt - ln.t < 0.3;
          return (
            <div key={i} style={{ display: 'flex', whiteSpace: 'pre' }}>
              <span style={{ color: '#615a4e', width: 32, textAlign: 'right', marginRight: 14 }}>{i + 1}</span>
              <span style={{ paddingLeft: ln.indent * 28 }}/>
              {ln.tokens.map((tok, j) => (
                <span key={j} style={{ color: tokColor(tok[0]) }}>{tok[1]}</span>
              ))}
              {fresh && (
                <span style={{
                  display: 'inline-block', width: 12, height: 24, marginLeft: 2,
                  background: '#d97757',
                  animation: 'tl-blink 0.5s steps(2) infinite',
                }}/>
              )}
            </div>
          );
        })}

        <div style={{
          position: 'absolute',
          left: 22, right: 22, bottom: 16,
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 16px',
          background: ciCheck ? 'rgba(91,163,111,0.16)' : 'rgba(255,255,255,0.04)',
          border: `1px solid ${ciCheck ? 'rgba(91,163,111,0.45)' : 'rgba(255,255,255,0.08)'}`,
          borderRadius: 8,
          transition: 'background 200ms, border-color 200ms',
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            background: ciCheck ? '#5ba36f' : (ciPulse ? '#febc2e' : '#444038'),
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: 14,
            boxShadow: ciCheck ? '0 0 0 6px rgba(91,163,111,0.18)' : 'none',
          }}>{ciCheck ? '✓' : (ciPulse ? '⋯' : '○')}</div>
          <div style={{
            fontSize: 14,
            color: ciCheck ? '#a3d4b3' : '#a8a195',
            letterSpacing: '0.08em',
          }}>
            {ciCheck ? 'CI · all checks passed · merged to main' : (ciPulse ? 'CI · running tests…' : 'CI · idle')}
          </div>
          {ciCheck && (
            <div style={{
              marginLeft: 'auto',
              fontSize: 13,
              color: '#a3d4b3',
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}>+342 −18</div>
          )}
        </div>
      </div>
    </div>
  );
}

function tokColor(kind) {
  switch (kind) {
    case 'kw': return '#d97757';
    case 'fn': return '#9bb8e0';
    case 'v':  return '#b8d6c5';
    default:   return '#e8e2d6';
  }
}

function Scene5() {
  return (
    <Sprite start={19.9} end={30.0}>
      {({ localTime }) => {
        const taskLabels = { SM: 'SPRINT', BE: 'API', FE: 'UI', QA: 'TESTS', DO: 'CI/CD' };
        const teamFade = animate({ from: 1, to: 0.35, start: 2.0, end: 3.4 })(localTime);
        const teamScale = animate({ from: 1, to: 0.78, start: 2.0, end: 3.4, ease: Easing.easeInOutCubic })(localTime);
        const tlScale = animate({ from: 2.3, to: 1.6, start: 2.0, end: 3.4 })(localTime);
        const tlY = animate({ from: TL_Y, to: TL_Y + 320, start: 2.0, end: 3.4, ease: Easing.easeInOutCubic })(localTime);
        const tlX = animate({ from: TL_X, to: 280, start: 2.0, end: 3.4, ease: Easing.easeInOutCubic })(localTime);

        return (
          <>
            {TEAM.map((m, i) => {
              const pos = TEAM_POS[i];
              const deliveredOn = localTime > 0.1 + i * 0.04;
              const scale = 1.25 * teamScale;
              const shiftX = animate({ from: 0, to: 180, start: 2.0, end: 3.4, ease: Easing.easeInOutCubic })(localTime);
              const shiftY = animate({ from: 0, to: 100, start: 2.0, end: 3.4, ease: Easing.easeInOutCubic })(localTime);
              return (
                <Person
                  key={m.id}
                  x={pos.x + shiftX}
                  y={pos.y + shiftY}
                  role={m.role}
                  scale={scale}
                  opacity={teamFade}
                  delivered={deliveredOn && localTime < 2.6}
                  taskBadge={!deliveredOn ? taskLabels[m.role] : null}
                />
              );
            })}

            <Person x={tlX} y={tlY} role="TL" scale={tlScale} highlight />

            <Sprite start={21.1} end={23.4}>
              {({ localTime: lt, duration: d }) => {
                const t = clamp(lt / d, 0, 1);
                const e = Easing.easeOutCubic(t);
                const x = 960;
                const y = TEAM_Y - 140 - e * 280;
                const scale = 0.6 + e * 0.8;
                const opacity = clamp(lt / 0.3, 0, 1) * clamp((d - lt) / 0.4, 0, 1);
                return (
                  <div style={{
                    position: 'absolute',
                    left: x, top: y,
                    transform: `translate(-50%, -50%) scale(${scale})`,
                    opacity,
                  }}>
                    <ProjectBox />
                  </div>
                );
              }}
            </Sprite>

            <Sprite start={22.5} end={30.0}>
              {({ localTime: lt }) => <ValueChart lt={lt} />}
            </Sprite>
          </>
        );
      }}
    </Sprite>
  );
}

function ProjectBox() {
  return (
    <div style={{
      width: 140, height: 110,
      background: '#d97757',
      borderRadius: 14,
      boxShadow: '0 18px 40px rgba(168,73,42,0.4), inset 0 -10px 0 rgba(0,0,0,0.1)',
      position: 'relative',
      border: '3px solid #a8492a',
    }}>
      <div style={{
        position: 'absolute',
        top: -3, bottom: -3, left: '50%',
        width: 14, marginLeft: -7,
        background: '#a8492a',
      }}/>
      <div style={{
        position: 'absolute',
        top: '50%', left: 0, right: 0,
        height: 6, marginTop: -3,
        background: '#a8492a', opacity: 0.5,
      }}/>
      <div style={{
        position: 'absolute',
        left: 0, right: 0, bottom: -36,
        textAlign: 'center',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 16,
        letterSpacing: '0.24em',
        color: '#1f1a14',
        fontWeight: 700,
      }}>PROJECT · v1.0</div>
    </div>
  );
}

function ValueChart({ lt }) {
  const slideIn = Easing.easeOutCubic(clamp(lt / 0.7, 0, 1));
  const tx = (1 - slideIn) * 80;
  const opacity = slideIn;

  const baseHeights = [50, 56, 52, 58, 55, 60];
  const targetHeights = [50, 56, 60, 80, 130, 200];
  const growT = clamp((lt - 0.6) / 1.8, 0, 1);
  const eGrow = Easing.easeOutCubic(growT);

  const chartX = 1080, chartY = 380;
  const chartW = 720, chartH = 380;
  const baselineY = chartY + chartH - 40;

  const barW = 70;
  const gap = (chartW - barW * 6 - 60) / 5;
  const startX = chartX + 30;

  const heights = baseHeights.map((h, i) => h + (targetHeights[i] - h) * eGrow);

  return (
    <div style={{
      position: 'absolute',
      left: 0, top: 0,
      width: STAGE_W, height: STAGE_H,
      transform: `translateX(${tx}px)`,
      opacity,
    }}>
      <div style={{
        position: 'absolute',
        left: chartX, top: chartY,
        width: chartW, height: chartH,
        background: '#fbf8f1',
        border: '2px solid #1f1a14',
        borderRadius: 18,
        boxShadow: '0 24px 60px rgba(31,26,20,0.18)',
      }}>
        <div style={{
          padding: '20px 26px 0',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 13,
          letterSpacing: '0.22em',
          color: '#a8492a',
          fontWeight: 700,
        }}>COMPANY VALUE · QoQ</div>
        <div style={{
          padding: '4px 26px 0',
          fontFamily: 'Inter, sans-serif',
          fontSize: 38,
          fontWeight: 800,
          color: '#1f1a14',
          letterSpacing: '-0.02em',
        }}>
          ▲ +{Math.round(eGrow * 247)}%
        </div>
      </div>

      <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width={STAGE_W} height={STAGE_H}>
        <line x1={chartX + 24} y1={baselineY} x2={chartX + chartW - 24} y2={baselineY}
          stroke="#1f1a14" strokeWidth="2" />
        {heights.map((h, i) => {
          const x = startX + i * (barW + gap);
          const y = baselineY - h;
          const isPost = i >= 3;
          return (
            <g key={i}>
              <rect x={x} y={y} width={barW} height={h}
                fill={isPost ? '#d97757' : '#cbbfa9'}
                rx="6"
              />
              {isPost && (
                <rect x={x} y={y} width={barW} height={Math.min(8, h)} fill="#a8492a" rx="3" />
              )}
            </g>
          );
        })}
        {growT > 0.5 && (
          <g opacity={clamp((growT - 0.5) / 0.3, 0, 1)}>
            <path
              d={`M ${startX + 0 * (barW + gap) + barW / 2} ${baselineY - heights[0]}
                  L ${startX + 1 * (barW + gap) + barW / 2} ${baselineY - heights[1]}
                  L ${startX + 2 * (barW + gap) + barW / 2} ${baselineY - heights[2]}
                  L ${startX + 3 * (barW + gap) + barW / 2} ${baselineY - heights[3]}
                  L ${startX + 4 * (barW + gap) + barW / 2} ${baselineY - heights[4]}
                  L ${startX + 5 * (barW + gap) + barW / 2} ${baselineY - heights[5]}`}
              stroke="#1f1a14" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" />
            <polygon
              points={`${startX + 5 * (barW + gap) + barW / 2 - 10},${baselineY - heights[5] + 4}
                       ${startX + 5 * (barW + gap) + barW / 2 + 10},${baselineY - heights[5] + 4}
                       ${startX + 5 * (barW + gap) + barW / 2},${baselineY - heights[5] - 14}`}
              fill="#1f1a14" />
          </g>
        )}
      </svg>
    </div>
  );
}

function TimeLabel() {
  const t = useTime();
  useEffect(() => {
    const root = document.querySelector('[data-video-root]');
    if (root) root.setAttribute('data-screen-label', `${Math.floor(t)}s`);
  }, [Math.floor(t)]);
  return (
    <div style={{
      position: 'absolute',
      right: 24, bottom: 18,
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: 12,
      color: 'rgba(31,26,20,0.35)',
      letterSpacing: '0.12em',
    }}>{`t=${t.toFixed(1)}s`}</div>
  );
}

function TitleBlock() {
  const { localTime, duration } = useSprite();
  const inT = Easing.easeOutCubic(clamp(localTime / 0.5, 0, 1));
  const outStart = duration - 0.4;
  const outT = localTime > outStart ? Easing.easeInCubic(clamp((localTime - outStart) / 0.4, 0, 1)) : 0;
  const opacity = inT * (1 - outT);
  const ty = (1 - inT) * 24;

  return (
    <div style={{
      position: 'absolute',
      left: 0, right: 0,
      top: 80,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      transform: `translateY(${ty}px)`,
      opacity,
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 20,
        letterSpacing: '0.42em',
        color: '#a8492a',
        fontWeight: 600,
        marginBottom: 14,
      }}>A DAY IN THE LIFE OF</div>
      <div style={{
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 92,
        fontWeight: 800,
        letterSpacing: '-0.035em',
        color: '#1f1a14',
        lineHeight: 1,
      }}>The Technical Lead</div>
    </div>
  );
}

function TLMain() {
  return (
    <>
      <Background />
      <Scene1 />
      <Scene2 />
      <Scene3 />
      <Scene4 />
      <Scene4_5 />
      <Scene5 />

      <Sprite start={0.1} end={2.7}>
        <TitleBlock />
      </Sprite>
      <Caption start={3.4}  end={6.2}  sub="Step 1" text="Gathers Business Requirements" y={70} />
      <Caption start={6.8}  end={11.3} sub="Step 2" text="Assigns Tasks Across the Team" y={70} />
      <Caption start={11.7} end={14.7} sub="Step 3" text="Removes Blockers · Mentors the Team" y={70} />
      <Caption start={15.1} end={19.7} sub="Step 4" text="Ships Code Alongside the Team" y={70} />
      <Caption start={20.1} end={22.0} sub="Step 5" text="The Team Ships" y={70} />
      <Caption start={22.2} end={29.9} sub="Outcome" text="Company Value, Compounding" y={70} />

      <TimeLabel />
    </>
  );
}

export { TLMain };

import React from 'react';
import { animate, Easing, useSprite } from '../animations.jsx';
import { PALETTE, MONO, SANS } from './constants';
import { CodeWindow, FeedbackToast, MorphArrow } from './primitives';
import {
  JavaLogo, JSLogo, JQueryLogo, ReactLogo,
  TomcatLogo, PostgresLogo, SpringLogo,
} from './logos';

// Scenes 1–4: Monolith intro, Java 7→8, jQuery→React, SQL→Spring JPA.
// Each scene is self-contained inside a <Sprite start end> in the main file.

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 1 — The Monolith (0–3s)
// A single big slab with the legacy stack crammed inside. Slow push-in.
// ─────────────────────────────────────────────────────────────────────────────
export function Scene1_Monolith() {
  const { progress } = useSprite();
  const zoom = 0.86 + 0.18 * Easing.easeOutCubic(progress); // slow ken-burns
  const slabIn = animate({ from: 40, to: 0, end: 0.3, ease: Easing.easeOutCubic })(progress);
  const slabOpacity = animate({ from: 0, to: 1, end: 0.25 })(progress);
  const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 4);

  return (
    <div style={{
      position: 'absolute', inset: 0,
      transform: `scale(${zoom})`,
      transformOrigin: '50% 55%',
    }}>
      {/* The monolith slab */}
      <div style={{
        position: 'absolute',
        left: 360, top: 220 + slabIn,
        width: 1200, height: 640,
        background: PALETTE.panel,
        border: `1px solid ${PALETTE.panelLine}`,
        borderRadius: 18,
        opacity: slabOpacity,
        boxShadow: '0 40px 100px rgba(14,26,43,0.25)',
        overflow: 'hidden',
      }}>
        {/* etched label */}
        <div style={{
          position: 'absolute', top: 32, left: 40,
          fontFamily: MONO, fontSize: 13, letterSpacing: '0.28em',
          color: '#5b6a7d', textTransform: 'uppercase',
        }}>
          users-platform · v3.42 · 2015
        </div>
        <div style={{
          position: 'absolute', top: 60, left: 40,
          fontFamily: SANS, fontSize: 76, fontWeight: 800,
          color: '#e8eef5', letterSpacing: '-0.03em', lineHeight: 1,
        }}>
          A monolith system
        </div>
        <div style={{
          position: 'absolute', top: 168, left: 42,
          width: 8, height: 8, borderRadius: 8,
          background: PALETTE.rose,
          opacity: 0.4 + 0.6 * pulse,
          boxShadow: `0 0 ${10 + 14 * pulse}px ${PALETTE.rose}`,
        }} />
        <div style={{
          position: 'absolute', top: 161, left: 60,
          fontFamily: MONO, fontSize: 13, color: '#a8b3c1',
          letterSpacing: '0.06em',
        }}>
          one war · one db · one deploy · one prayer
        </div>

        {/* Tech icons crammed inside — staggered fade-in */}
        {[
          { left: 60,  el: <><JavaLogo size={120} /><div style={{ position: 'absolute', top: -4, right: -4, background: PALETTE.amber, color: PALETTE.panel, fontFamily: MONO, fontSize: 14, fontWeight: 800, padding: '3px 8px', borderRadius: 4 }}>7</div></>, start: 0.30 },
          { left: 240, el: <><JSLogo size={92} /><div style={{ position: 'absolute', top: -8, right: -22, fontFamily: MONO, fontSize: 11, color: '#a8b3c1', background: 'rgba(255,255,255,0.06)', padding: '2px 6px', borderRadius: 4 }}>+ AJAX</div></>, start: 0.40 },
          { left: 400, el: <JQueryLogo size={92} />, start: 0.50 },
          { left: 560, el: <TomcatLogo size={96} />, start: 0.60 },
          { left: 720, el: <PostgresLogo size={92} />, start: 0.70 },
        ].map((it, i) => {
          const op = animate({ from: 0, to: 1, start: it.start, end: it.start + 0.15, ease: Easing.easeOutCubic })(progress);
          const ty = animate({ from: 16, to: 0, start: it.start, end: it.start + 0.18, ease: Easing.easeOutCubic })(progress);
          return (
            <div key={i} style={{ position: 'absolute', top: 240 + ty, left: it.left, opacity: op }}>
              {it.el}
            </div>
          );
        })}

        {/* code peek */}
        <div style={{
          position: 'absolute', top: 410, left: 60, right: 60,
          padding: '20px 28px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 10,
          fontFamily: MONO, fontSize: 16, lineHeight: 1.7,
          color: '#a8b3c1',
          opacity: animate({ from: 0, to: 1, start: 0.55, end: 0.75, ease: Easing.easeOutCubic })(progress),
          transition: 'opacity 500ms',
        }}>
          <div><span style={{ color: '#c084fc' }}>String</span> sql = <span style={{ color: '#a3e635' }}>"SELECT * FROM users WHERE active=1 AND..."</span>;</div>
          <div><span style={{ color: '#c084fc' }}>Statement</span> stmt = conn.<span style={{ color: '#60a5fa' }}>prepareStatement</span>(sql);</div>
          <div style={{ color: '#5b6a7d' }}>// 4,812 more lines of UserService.java...</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 2 — Java 7 → Java 8 (3–6s)
// Big Java cup centered, 7→8 tag flip, side-by-side code crossfade.
// ─────────────────────────────────────────────────────────────────────────────
export function Scene2_Java8() {
  const { progress, localTime } = useSprite();
  const cupY = animate({ from: -40, to: 0, end: 0.3, ease: Easing.easeOutCubic })(progress);
  const cupOpacity = animate({ from: 0, to: 1, end: 0.3 })(progress);
  const arrowProg = animate({ from: 0, to: 1, start: 0.3, end: 0.6, ease: Easing.easeOutCubic })(progress);
  const tag8Op = animate({ from: 0, to: 1, start: 0.5, end: 0.7, ease: Easing.easeOutBack })(progress);
  const tag7Op = animate({ from: 1, to: 0, start: 0.45, end: 0.6 })(progress);
  const oldCodeOp = animate({ from: 0, to: 1, end: 0.25 })(progress) * animate({ from: 1, to: 0.25, start: 0.55, end: 0.75 })(progress);
  const newCodeOp = animate({ from: 0, to: 1, start: 0.55, end: 0.8, ease: Easing.easeOutCubic })(progress);
  const toastOp = animate({ from: 0, to: 1, start: 0.7, end: 0.9, ease: Easing.easeOutCubic })(progress);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Old code (left) — fades down */}
      <div style={{ opacity: oldCodeOp, transition: 'opacity 200ms' }}>
        <CodeWindow
          x={120} y={310} width={620}
          title="UserService.java"
          language="java 7"
          lines={[
            { tokens: [{ text: 'List<User> active = ', color: '#d6dde6' },
                       { text: 'new', color: '#c084fc' },
                       { text: ' ArrayList<>();', color: '#d6dde6' }] },
            { tokens: [{ text: 'for', color: '#c084fc' },
                       { text: ' (User u : users) {', color: '#d6dde6' }] },
            { tokens: [{ text: '  if', color: '#c084fc' },
                       { text: ' (u.isActive()) {', color: '#d6dde6' }] },
            { tokens: [{ text: '    active.add(u);', color: '#d6dde6' }] },
            { tokens: [{ text: '  }', color: '#d6dde6' }] },
            { tokens: [{ text: '}', color: '#d6dde6' }] },
          ]}
        />
      </div>

      {/* Center: Java cup + version tag */}
      <div style={{
        position: 'absolute', left: 880, top: 360 + cupY, opacity: cupOpacity,
      }}>
        <JavaLogo size={180} />
        <div style={{
          position: 'absolute', top: 60, left: 70,
          width: 70, height: 70, borderRadius: 70,
          background: PALETTE.cream,
          border: `3px solid ${PALETTE.ink}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontSize: 36, fontWeight: 800, color: PALETTE.ink,
          opacity: tag7Op,
        }}>7</div>
        <div style={{
          position: 'absolute', top: 60, left: 70,
          width: 70, height: 70, borderRadius: 70,
          background: PALETTE.terra,
          border: `3px solid ${PALETTE.ink}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontSize: 36, fontWeight: 800, color: PALETTE.cream,
          opacity: tag8Op,
          transform: `scale(${0.6 + 0.4 * tag8Op})`,
        }}>8</div>
      </div>

      <MorphArrow x={780} y={430} length={120} progress={arrowProg} label="upgrade" />

      {/* New code (right) — fades in */}
      <div style={{ opacity: newCodeOp, transition: 'opacity 200ms' }}>
        <CodeWindow
          x={1180} y={310} width={620}
          title="UserService.java"
          language="java 8"
          lines={[
            { tokens: [{ text: 'List<User> active = users', color: '#d6dde6' }] },
            { tokens: [{ text: '  .', color: '#d6dde6' },
                       { text: 'stream', color: '#60a5fa' },
                       { text: '()', color: '#d6dde6' }] },
            { tokens: [{ text: '  .', color: '#d6dde6' },
                       { text: 'filter', color: '#60a5fa' },
                       { text: '(User::isActive)', color: '#d6dde6' }] },
            { tokens: [{ text: '  .', color: '#d6dde6' },
                       { text: 'collect', color: '#60a5fa' },
                       { text: '(toList());', color: '#d6dde6' }] },
            { tokens: [{ text: '', color: '#d6dde6' }] },
            { tokens: [{ text: '// 6 lines → 4. lambdas FTW.', color: '#5b6a7d' }] },
          ]}
        />
      </div>

      {/* Feedback toast */}
      <div style={{ opacity: toastOp, transition: 'opacity 200ms' }}>
        <FeedbackToast
          x={1200} y={620}
          title="JDK 8 unlocks"
          items={['Lambdas & method refs', 'Stream API', 'Optional<T>', 'CompletableFuture']}
          accent={PALETTE.terra}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 3 — jQuery/AJAX → React (6–9s)
// ─────────────────────────────────────────────────────────────────────────────
export function Scene3_React() {
  const { progress } = useSprite();
  const leftIn = animate({ from: 60, to: 0, end: 0.25, ease: Easing.easeOutCubic })(progress);
  const leftOp = animate({ from: 0, to: 1, end: 0.25 })(progress)
               * animate({ from: 1, to: 0.18, start: 0.55, end: 0.8 })(progress);
  const rightOp = animate({ from: 0, to: 1, start: 0.5, end: 0.78, ease: Easing.easeOutCubic })(progress);
  const arrowProg = animate({ from: 0, to: 1, start: 0.3, end: 0.6, ease: Easing.easeOutCubic })(progress);
  const reactIn = animate({ from: 40, to: 0, start: 0.5, end: 0.75, ease: Easing.easeOutBack })(progress);
  const toastOp = animate({ from: 0, to: 1, start: 0.7, end: 0.9 })(progress);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Left: jQuery + AJAX */}
      <div style={{ opacity: leftOp, transform: `translateY(${leftIn}px)`, transition: 'opacity 200ms' }}>
        <div style={{ position: 'absolute', left: 220, top: 280 }}>
          <JQueryLogo size={120} />
          <div style={{
            position: 'absolute', top: 60, left: 130,
            fontFamily: MONO, fontSize: 14, color: PALETTE.inkMid,
            letterSpacing: '0.18em', textTransform: 'uppercase',
          }}>+ AJAX</div>
        </div>
        <CodeWindow
          x={160} y={460} width={620}
          title="users.js"
          language="javascript"
          lines={[
            { tokens: [{ text: '$.', color: '#60a5fa' },
                       { text: 'ajax', color: '#60a5fa' },
                       { text: '({', color: '#d6dde6' }] },
            { tokens: [{ text: '  url: ', color: '#d6dde6' },
                       { text: '"/api/users"', color: '#a3e635' },
                       { text: ',', color: '#d6dde6' }] },
            { tokens: [{ text: '  success: ', color: '#d6dde6' },
                       { text: 'function', color: '#c084fc' },
                       { text: '(data) {', color: '#d6dde6' }] },
            { tokens: [{ text: '    $(', color: '#d6dde6' },
                       { text: '"#list"', color: '#a3e635' },
                       { text: ').html(render(data));', color: '#d6dde6' }] },
            { tokens: [{ text: '  }', color: '#d6dde6' }] },
            { tokens: [{ text: '});', color: '#d6dde6' }] },
          ]}
        />
      </div>

      <MorphArrow x={820} y={500} length={140} progress={arrowProg} label="adopt" />

      {/* Right: React */}
      <div style={{ opacity: rightOp, transform: `translateY(${reactIn}px)`, transition: 'opacity 200ms' }}>
        <div style={{ position: 'absolute', left: 1080, top: 260 }}>
          <ReactLogo size={140} spinSpeed={3} />
        </div>
        <CodeWindow
          x={1080} y={440} width={680}
          title="UserList.jsx"
          language="react"
          lines={[
            { tokens: [{ text: 'function', color: '#c084fc' },
                       { text: ' UserList() {', color: '#d6dde6' }] },
            { tokens: [{ text: '  const', color: '#c084fc' },
                       { text: ' [users, setUsers] = ', color: '#d6dde6' },
                       { text: 'useState', color: '#60a5fa' },
                       { text: '([]);', color: '#d6dde6' }] },
            { tokens: [{ text: '  ', color: '#d6dde6' },
                       { text: 'useEffect', color: '#60a5fa' },
                       { text: '(() => fetch(', color: '#d6dde6' },
                       { text: '"/api/users"', color: '#a3e635' },
                       { text: ')...);', color: '#d6dde6' }] },
            { tokens: [{ text: '  return ', color: '#c084fc' },
                       { text: 'users.map(u => <Row user={u} />);', color: '#d6dde6' }] },
            { tokens: [{ text: '}', color: '#d6dde6' }] },
          ]}
        />
      </div>

      <div style={{ opacity: toastOp, transition: 'opacity 200ms' }}>
        <FeedbackToast
          x={1140} y={780}
          title="React adopted"
          items={['Components + props', 'Hooks + state', 'Virtual DOM', 'Webpack / Vite build']}
          accent={PALETTE.blue}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 4 — Raw SQL strings → Spring Data JPA (9–12s)
// ─────────────────────────────────────────────────────────────────────────────
export function Scene4_SpringJPA() {
  const { progress } = useSprite();
  const oldOp = animate({ from: 0, to: 1, end: 0.25 })(progress)
              * animate({ from: 1, to: 0.2, start: 0.55, end: 0.78 })(progress);
  const newOp = animate({ from: 0, to: 1, start: 0.5, end: 0.78, ease: Easing.easeOutCubic })(progress);
  const springScale = animate({ from: 0, to: 1, start: 0.5, end: 0.75, ease: Easing.easeOutBack })(progress);
  const arrowProg = animate({ from: 0, to: 1, start: 0.3, end: 0.6 })(progress);
  const toastOp = animate({ from: 0, to: 1, start: 0.7, end: 0.9 })(progress);
  const dbDrift = Math.sin(progress * Math.PI * 2) * 4;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Old: raw JDBC */}
      <div style={{ opacity: oldOp, transition: 'opacity 200ms' }}>
        <div style={{
          position: 'absolute', left: 200, top: 280,
          fontFamily: MONO, fontSize: 14, color: PALETTE.rose,
          letterSpacing: '0.18em', textTransform: 'uppercase',
        }}>
          ✕ &nbsp; raw JDBC, strings, leaks
        </div>
        <CodeWindow
          x={160} y={320} width={680}
          title="UserDao.java"
          language="jdbc"
          lines={[
            { tokens: [{ text: 'String', color: '#c084fc' },
                       { text: ' sql = ', color: '#d6dde6' },
                       { text: '"SELECT * FROM users "', color: '#a3e635' }] },
            { tokens: [{ text: '         + ', color: '#d6dde6' },
                       { text: '"WHERE active = ? AND tier = ?"', color: '#a3e635' },
                       { text: ';', color: '#d6dde6' }] },
            { tokens: [{ text: 'PreparedStatement ps = conn.prepareStatement(sql);', color: '#d6dde6' }] },
            { tokens: [{ text: 'ps.setBoolean(1, true);', color: '#d6dde6' }] },
            { tokens: [{ text: 'ps.setString(2, tier);', color: '#d6dde6' }] },
            { tokens: [{ text: 'ResultSet rs = ps.executeQuery();', color: '#d6dde6' }] },
            { tokens: [{ text: '// ...20 lines of mapping + try/catch...', color: '#5b6a7d' }] },
          ]}
        />
      </div>

      <MorphArrow x={880} y={490} length={120} progress={arrowProg} label="refactor" />

      {/* New: Spring Data JPA */}
      <div style={{ opacity: newOp, transition: 'opacity 200ms' }}>
        <div style={{
          position: 'absolute', left: 1060, top: 260,
          transform: `scale(${springScale})`,
          transformOrigin: 'left center',
        }}>
          <SpringLogo size={100} />
        </div>
        <div style={{
          position: 'absolute', left: 1180, top: 286,
          fontFamily: SANS, fontSize: 32, fontWeight: 700,
          color: PALETTE.mint, letterSpacing: '-0.02em',
          opacity: springScale,
        }}>Spring Boot + JPA</div>
        <CodeWindow
          x={1060} y={380} width={720}
          title="UserRepository.java"
          language="spring data"
          lines={[
            { tokens: [{ text: '@Repository', color: '#e0a23a' }] },
            { tokens: [{ text: 'interface', color: '#c084fc' },
                       { text: ' UserRepo ', color: '#d6dde6' },
                       { text: 'extends', color: '#c084fc' },
                       { text: ' JpaRepository<User, Long> {', color: '#d6dde6' }] },
            { tokens: [{ text: '', color: '#d6dde6' }] },
            { tokens: [{ text: '  List<User> ', color: '#d6dde6' },
                       { text: 'findByActiveAndTier', color: '#60a5fa' },
                       { text: '(', color: '#d6dde6' }] },
            { tokens: [{ text: '    ', color: '#d6dde6' },
                       { text: 'boolean', color: '#c084fc' },
                       { text: ' active, ', color: '#d6dde6' },
                       { text: 'String', color: '#c084fc' },
                       { text: ' tier);', color: '#d6dde6' }] },
            { tokens: [{ text: '}', color: '#d6dde6' }] },
            { tokens: [{ text: '// 28 lines → 4. zero SQL.', color: '#5b6a7d' }] },
          ]}
        />
      </div>

      {/* Postgres icon drifts in corner */}
      <div style={{
        position: 'absolute', left: 1700, top: 720 + dbDrift, opacity: newOp,
      }}>
        <PostgresLogo size={88} />
      </div>

      <div style={{ opacity: toastOp, transition: 'opacity 200ms' }}>
        <FeedbackToast
          x={1080} y={780}
          title="Data layer modernized"
          items={['@Entity mapping', 'Repositories & query methods', 'Transactions & connection pool', 'Flyway / Liquibase migrations']}
          accent={PALETTE.mint}
        />
      </div>
    </div>
  );
}

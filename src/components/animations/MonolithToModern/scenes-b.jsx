import React from 'react';
import { animate, Easing, useSprite } from '../animations.jsx';
import { PALETTE, MONO, SANS } from './constants';
import { CodeWindow, FeedbackToast, MorphArrow } from './primitives';
import {
  DockerLogo, TomcatLogo, SpringLogo,
  K8sLogo, KafkaLogo, RedisLogo, PostgresLogo,
  JavaLogo, ReactLogo,
} from './logos';

// Scenes 5–7: Tomcat → Docker, Monolith → Microservices, Final modern stack.

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 5 — Tomcat WAR → Docker containers (12–15s)
// ─────────────────────────────────────────────────────────────────────────────
export function Scene5_Docker() {
  const { progress } = useSprite();
  const tomcatOp = animate({ from: 0, to: 1, end: 0.25 })(progress)
                 * animate({ from: 1, to: 0.15, start: 0.5, end: 0.75 })(progress);
  const warY = animate({ from: -100, to: 30, end: 0.45, ease: Easing.easeInQuad })(progress);
  const warOp = animate({ from: 0, to: 1, end: 0.2 })(progress)
              * animate({ from: 1, to: 0, start: 0.4, end: 0.5 })(progress);
  const arrowProg = animate({ from: 0, to: 1, start: 0.35, end: 0.6 })(progress);
  const dockerScale = animate({ from: 0.3, to: 1, start: 0.5, end: 0.78, ease: Easing.easeOutBack })(progress);
  const dockerOp = animate({ from: 0, to: 1, start: 0.5, end: 0.7 })(progress);
  const toastOp = animate({ from: 0, to: 1, start: 0.7, end: 0.9 })(progress);

  // staggered container bounces in after docker arrives
  const cBounce = (delay) => {
    const t = animate({ from: 0, to: 1, start: 0.58 + delay, end: 0.78 + delay, ease: Easing.easeOutBack })(progress);
    return t;
  };

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Left side: old deployment */}
      <div style={{ opacity: tomcatOp }}>
        <div style={{
          position: 'absolute', left: 200, top: 280,
          fontFamily: MONO, fontSize: 14, color: PALETTE.inkMid,
          letterSpacing: '0.18em', textTransform: 'uppercase',
        }}>
          one big WAR · one big server
        </div>

        {/* WAR file falling into Tomcat */}
        <div style={{
          position: 'absolute', left: 280, top: 320 + warY,
          opacity: warOp,
        }}>
          <div style={{
            padding: '14px 24px',
            background: PALETTE.amber,
            border: `2px solid ${PALETTE.ink}`,
            borderRadius: 6,
            fontFamily: MONO, fontWeight: 800, fontSize: 22,
            color: PALETTE.ink,
            boxShadow: '0 12px 24px rgba(14,26,43,0.2)',
            transform: 'rotate(-3deg)',
          }}>
            users-app.war
            <div style={{ fontSize: 10, letterSpacing: '0.18em', marginTop: 4, opacity: 0.7 }}>
              82 MB · 47s to deploy
            </div>
          </div>
        </div>

        <div style={{ position: 'absolute', left: 220, top: 440 }}>
          <TomcatLogo size={200} />
        </div>
        <div style={{
          position: 'absolute', left: 240, top: 660,
          fontFamily: MONO, fontSize: 13, color: PALETTE.inkDim,
        }}>
          ↳ &nbsp; works on my server™
        </div>
      </div>

      <MorphArrow x={520} y={540} length={140} progress={arrowProg} label="containerize" />

      {/* Right: Docker */}
      <div style={{
        position: 'absolute', left: 760, top: 300,
        opacity: dockerOp,
        transform: `scale(${dockerScale})`,
        transformOrigin: 'left top',
      }}>
        <DockerLogo size={260} />
      </div>
      <div style={{
        position: 'absolute', left: 1060, top: 350,
        fontFamily: SANS, fontSize: 44, fontWeight: 800,
        color: PALETTE.blue, letterSpacing: '-0.02em',
        opacity: dockerOp,
      }}>
        Docker
      </div>
      <div style={{
        position: 'absolute', left: 1060, top: 408,
        fontFamily: MONO, fontSize: 14, color: PALETTE.inkMid,
        opacity: dockerOp,
        letterSpacing: '0.08em',
      }}>
        FROM eclipse-temurin:21-jre
      </div>

      {/* Container farm */}
      {[
        { label: 'app',    delay: 0.00, color: PALETTE.blue,  x: 760  },
        { label: 'redis',  delay: 0.03, color: PALETTE.rose,  x: 920  },
        { label: 'pg',     delay: 0.06, color: PALETTE.mint,  x: 1080 },
        { label: 'kafka',  delay: 0.09, color: PALETTE.ink,   x: 1240 },
        { label: 'nginx',  delay: 0.12, color: PALETTE.amber, x: 1400 },
      ].map((c, i) => {
        const b = cBounce(c.delay);
        return (
          <div key={i} style={{
            position: 'absolute', left: c.x, top: 640,
            width: 130, height: 130,
            background: PALETTE.cream,
            border: `2px solid ${c.color}`,
            borderRadius: 10,
            opacity: b,
            transform: `translateY(${(1 - b) * 24}px) scale(${0.7 + 0.3 * b})`,
            transformOrigin: 'center bottom',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 8,
            boxShadow: '0 8px 20px rgba(14,26,43,0.12)',
          }}>
            <div style={{
              fontFamily: MONO, fontSize: 11, color: c.color,
              letterSpacing: '0.18em', textTransform: 'uppercase',
            }}>container</div>
            <div style={{
              fontFamily: MONO, fontSize: 22, fontWeight: 800, color: PALETTE.ink,
            }}>{c.label}</div>
            <div style={{
              fontFamily: MONO, fontSize: 10, color: PALETTE.inkDim,
            }}>:{8000 + i}</div>
          </div>
        );
      })}

      <div style={{ opacity: toastOp }}>
        <FeedbackToast
          x={820} y={810}
          title="Deployments solved"
          items={['Reproducible builds', 'Portable across envs', 'Stateless & scalable', 'CI/CD pipelines unblocked']}
          accent={PALETTE.blue}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 6 — Monolith fractures into Microservices (15–18s)
// ─────────────────────────────────────────────────────────────────────────────
export function Scene6_Microservices() {
  const { progress } = useSprite();
  const slabIn = animate({ from: 0, to: 1, end: 0.2, ease: Easing.easeOutCubic })(progress);
  // shake before crack
  const shake = progress > 0.2 && progress < 0.4
    ? Math.sin(progress * 100) * (progress - 0.2) * 60
    : 0;
  // fracture: pieces fly outward starting around progress=0.4
  const fractProg = animate({ from: 0, to: 1, start: 0.35, end: 0.65, ease: Easing.easeOutCubic })(progress);
  // services bloom in around 0.55
  const svcBloom = (delay) => animate({
    from: 0, to: 1,
    start: 0.55 + delay, end: 0.75 + delay,
    ease: Easing.easeOutBack,
  })(progress);
  // infra orbits in
  const infraOp = animate({ from: 0, to: 1, start: 0.65, end: 0.85, ease: Easing.easeOutCubic })(progress);

  // Service nodes arranged around center (960, 540) in a circle
  const services = [
    { id: 'auth-svc',   angle: -90, color: PALETTE.terra, icon: <SpringLogo size={36} /> },
    { id: 'user-svc',   angle: -30, color: PALETTE.blue,  icon: <SpringLogo size={36} /> },
    { id: 'order-svc',  angle:  30, color: PALETTE.mint,  icon: <SpringLogo size={36} /> },
    { id: 'notif-svc',  angle:  90, color: PALETTE.amber, icon: <SpringLogo size={36} /> },
    { id: 'search-svc', angle: 150, color: PALETTE.rose,  icon: <SpringLogo size={36} /> },
    { id: 'pay-svc',    angle: 210, color: PALETTE.ink,   icon: <SpringLogo size={36} /> },
  ];
  const cx = 960, cy = 540, R = 260;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Caption */}
      <div style={{
        position: 'absolute', top: 200, left: 0, right: 0,
        textAlign: 'center',
        fontFamily: SANS, fontSize: 24, fontWeight: 600,
        color: PALETTE.inkMid, letterSpacing: '-0.01em',
        opacity: animate({ from: 0, to: 1, end: 0.2 })(progress)
               * animate({ from: 1, to: 0, start: 0.55, end: 0.7 })(progress),
      }}>
        the monolith splits…
      </div>

      {/* The monolith — shrinks/fractures */}
      {fractProg < 1 && (
        <div style={{
          position: 'absolute',
          left: cx - 280 + shake, top: cy - 140,
          width: 560, height: 280,
          background: PALETTE.panel,
          border: `1px solid ${PALETTE.panelLine}`,
          borderRadius: 14,
          opacity: slabIn * (1 - fractProg),
          transform: `scale(${1 - 0.4 * fractProg})`,
          transformOrigin: 'center',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#d6dde6',
          fontFamily: SANS, fontSize: 56, fontWeight: 800,
          letterSpacing: '-0.02em',
          boxShadow: '0 30px 80px rgba(14,26,43,0.3)',
        }}>
          MONOLITH
        </div>
      )}

      {/* Fragment pieces flying outward */}
      {fractProg > 0 && fractProg < 1 && services.map((s, i) => {
        const a = (s.angle * Math.PI) / 180;
        const r = 80 + 200 * fractProg;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        return (
          <div key={i} style={{
            position: 'absolute',
            left: px - 40, top: py - 30,
            width: 80, height: 60,
            background: PALETTE.panel,
            border: `1px solid ${PALETTE.panelLine}`,
            borderRadius: 6,
            opacity: 1 - fractProg,
            transform: `rotate(${s.angle * fractProg * 0.6}deg)`,
          }} />
        );
      })}

      {/* Central gateway */}
      <div style={{
        position: 'absolute',
        left: cx - 80, top: cy - 50,
        width: 160, height: 100,
        background: PALETTE.ink,
        color: PALETTE.cream,
        borderRadius: 10,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 4,
        fontFamily: MONO,
        opacity: svcBloom(0),
        transform: `scale(${0.5 + 0.5 * svcBloom(0)})`,
      }}>
        <div style={{ fontSize: 11, letterSpacing: '0.22em', opacity: 0.6 }}>EDGE</div>
        <div style={{ fontSize: 20, fontWeight: 800 }}>api-gateway</div>
      </div>

      {/* Service nodes */}
      {services.map((s, i) => {
        const a = (s.angle * Math.PI) / 180;
        const px = cx + Math.cos(a) * R;
        const py = cy + Math.sin(a) * R;
        const b = svcBloom(i * 0.025);
        return (
          <React.Fragment key={s.id}>
            {/* connection line */}
            <svg style={{
              position: 'absolute', left: 0, top: 0,
              width: 1920, height: 1080, pointerEvents: 'none',
              opacity: b * 0.6,
            }}>
              <line x1={cx} y1={cy} x2={px} y2={py}
                stroke={s.color} strokeWidth="1.5"
                strokeDasharray="4 4" />
            </svg>
            {/* node */}
            <div style={{
              position: 'absolute',
              left: px - 70, top: py - 36,
              width: 140, height: 72,
              background: PALETTE.cream,
              border: `2px solid ${s.color}`,
              borderRadius: 10,
              opacity: b,
              transform: `scale(${0.5 + 0.5 * b})`,
              boxShadow: '0 6px 16px rgba(14,26,43,0.12)',
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '0 12px',
            }}>
              {s.icon}
              <div>
                <div style={{
                  fontFamily: MONO, fontSize: 10, color: s.color,
                  letterSpacing: '0.16em', textTransform: 'uppercase',
                }}>service</div>
                <div style={{
                  fontFamily: MONO, fontSize: 15, fontWeight: 700,
                  color: PALETTE.ink,
                }}>{s.id}</div>
              </div>
            </div>
          </React.Fragment>
        );
      })}

      {/* Infra orbiting in corners */}
      <div style={{ opacity: infraOp }}>
        <div style={{ position: 'absolute', left: 120, top: 300, textAlign: 'center' }}>
          <K8sLogo size={84} />
          <div style={{ fontFamily: MONO, fontSize: 12, color: PALETTE.inkMid,
                        marginTop: 6, letterSpacing: '0.12em' }}>kubernetes</div>
        </div>
        <div style={{ position: 'absolute', left: 120, top: 660, textAlign: 'center' }}>
          <KafkaLogo size={84} />
          <div style={{ fontFamily: MONO, fontSize: 12, color: PALETTE.inkMid,
                        marginTop: 6, letterSpacing: '0.12em' }}>kafka · events</div>
        </div>
        <div style={{ position: 'absolute', left: 1680, top: 300, textAlign: 'center' }}>
          <RedisLogo size={84} />
          <div style={{ fontFamily: MONO, fontSize: 12, color: PALETTE.inkMid,
                        marginTop: 6, letterSpacing: '0.12em' }}>redis · cache</div>
        </div>
        <div style={{ position: 'absolute', left: 1680, top: 660, textAlign: 'center' }}>
          <PostgresLogo size={84} />
          <div style={{ fontFamily: MONO, fontSize: 12, color: PALETTE.inkMid,
                        marginTop: 6, letterSpacing: '0.12em' }}>postgres · per svc</div>
        </div>
      </div>

      <div style={{ opacity: infraOp }}>
        <FeedbackToast
          x={760} y={870}
          title="Distributed by design"
          items={['Independent deploys', 'Horizontal scale', 'Bounded contexts', 'Event-driven & observable']}
          accent={PALETTE.terra}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 7 — Final stack reveal (18–20s)
// ─────────────────────────────────────────────────────────────────────────────
export function Scene7_ModernStack() {
  const { progress } = useSprite();
  const titleOp = animate({ from: 0, to: 1, end: 0.4, ease: Easing.easeOutCubic })(progress);
  const titleY = animate({ from: 20, to: 0, end: 0.4, ease: Easing.easeOutCubic })(progress);

  const logos = [
    { C: JavaLogo,     label: 'Java 21',     accent: PALETTE.terra },
    { C: SpringLogo,   label: 'Spring Boot', accent: PALETTE.mint  },
    { C: ReactLogo,    label: 'React',       accent: PALETTE.blue  },
    { C: DockerLogo,   label: 'Docker',      accent: PALETTE.blue  },
    { C: K8sLogo,      label: 'Kubernetes',  accent: PALETTE.blue  },
    { C: KafkaLogo,    label: 'Kafka',       accent: PALETTE.ink   },
    { C: RedisLogo,    label: 'Redis',       accent: PALETTE.rose  },
    { C: PostgresLogo, label: 'Postgres',    accent: PALETTE.mint  },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{
        position: 'absolute', top: 230, left: 0, right: 0,
        textAlign: 'center',
        opacity: titleOp,
        transform: `translateY(${titleY}px)`,
      }}>
        <div style={{
          fontFamily: MONO, fontSize: 14, color: PALETTE.terra,
          letterSpacing: '0.32em', textTransform: 'uppercase',
          marginBottom: 16,
        }}>
          users-platform · v8.0 · 2026
        </div>
        <div style={{
          fontFamily: SANS, fontSize: 104, fontWeight: 800,
          color: PALETTE.ink, letterSpacing: '-0.035em', lineHeight: 0.95,
        }}>
          Distributed. Containerized.
        </div>
        <div style={{
          fontFamily: SANS, fontSize: 104, fontWeight: 800,
          color: PALETTE.terra, letterSpacing: '-0.035em', lineHeight: 1.1,
          fontStyle: 'italic',
        }}>
          Reactive.
        </div>
      </div>

      {/* Logo row */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 200,
        display: 'flex', justifyContent: 'center', gap: 56,
      }}>
        {logos.map((l, i) => {
          const b = animate({
            from: 0, to: 1,
            start: 0.2 + i * 0.04, end: 0.5 + i * 0.04,
            ease: Easing.easeOutBack,
          })(progress);
          return (
            <div key={i} style={{
              opacity: b,
              transform: `translateY(${(1 - b) * 30}px) scale(${0.6 + 0.4 * b})`,
              textAlign: 'center',
            }}>
              <l.C size={86} />
              <div style={{
                marginTop: 12,
                fontFamily: MONO, fontSize: 13, color: PALETTE.inkMid,
                letterSpacing: '0.14em',
              }}>{l.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

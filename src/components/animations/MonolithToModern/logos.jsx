// Tech logos — simplified inline SVG icons.
// All accept { size, opacity, style } and are square-viewBox 100x100 unless noted.
import React from 'react';

export function JavaLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      {/* steam */}
      <g stroke="#e76f00" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M38 8 Q44 18 38 28 Q32 38 38 48" />
        <path d="M50 4 Q56 14 50 24 Q44 34 50 44" />
        <path d="M62 8 Q68 18 62 28 Q56 38 62 48" />
      </g>
      {/* cup body */}
      <path d="M28 52 L72 52 L70 78 Q70 88 60 88 L40 88 Q30 88 30 78 Z" fill="#5382a1" />
      {/* handle */}
      <path d="M72 58 Q86 58 86 70 Q86 82 72 82" stroke="#5382a1" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* saucer */}
      <ellipse cx="50" cy="92" rx="28" ry="3" fill="#1f3a5f" opacity="0.3" />
    </svg>
  );
}

export function JSLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <rect width="100" height="100" rx="8" fill="#f7df1e" />
      <text x="92" y="84" textAnchor="end" fontSize="38" fontWeight="800" fill="#1a1a1a"
            fontFamily="JetBrains Mono, monospace">JS</text>
    </svg>
  );
}

export function JQueryLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <circle cx="50" cy="50" r="46" fill="#0769ad" />
      <text x="50" y="62" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff"
            fontFamily="Inter, system-ui, sans-serif" letterSpacing="-0.04em">jQuery</text>
    </svg>
  );
}

export function ReactLogo({ size = 80, style, spinSpeed = 4 }) {
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={style}>
      <g>
        <circle r="7" fill="#61dafb" />
        <g fill="none" stroke="#61dafb" strokeWidth="3">
          <ellipse rx="42" ry="16" />
          <ellipse rx="42" ry="16" transform="rotate(60)" />
          <ellipse rx="42" ry="16" transform="rotate(120)" />
        </g>
        <animateTransform attributeName="transform" type="rotate"
          from="0" to="360" dur={`${spinSpeed}s`} repeatCount="indefinite" />
      </g>
    </svg>
  );
}

export function DockerLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 110 80" style={style}>
      {/* stacked containers */}
      <g fill="#2496ed">
        <rect x="8" y="38" width="14" height="14" rx="1" />
        <rect x="24" y="38" width="14" height="14" rx="1" />
        <rect x="40" y="38" width="14" height="14" rx="1" />
        <rect x="56" y="38" width="14" height="14" rx="1" />
        <rect x="24" y="22" width="14" height="14" rx="1" />
        <rect x="40" y="22" width="14" height="14" rx="1" />
        <rect x="56" y="22" width="14" height="14" rx="1" />
        <rect x="40" y="6"  width="14" height="14" rx="1" />
      </g>
      {/* whale body */}
      <path d="M2 56 Q2 70 18 72 L80 72 Q102 72 104 50 L100 48 Q96 52 92 50 Q88 46 84 50 Q80 54 76 52 L2 52 Z" fill="#2496ed" />
      {/* eye */}
      <circle cx="14" cy="61" r="1.8" fill="#fff" />
      {/* spout */}
      <path d="M96 38 Q98 32 102 30" stroke="#2496ed" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SpringLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <path d="M50 8 Q22 16 22 46 Q22 72 46 82 Q66 90 82 78"
            stroke="#6db33f" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M82 78 L84 56 M82 78 L60 76" stroke="#6db33f" strokeWidth="9"
            fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function K8sLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={style}>
      <polygon points="0,-44 38,-22 38,22 0,44 -38,22 -38,-22"
               stroke="#326ce5" strokeWidth="3" fill="#326ce5" fillOpacity="0.12" strokeLinejoin="round" />
      <g stroke="#326ce5" strokeWidth="2.5" fill="none">
        <circle r="10" />
        <line x1="0" y1="-10" x2="0" y2="-28" />
        <line x1="-9" y1="-5" x2="-25" y2="-15" />
        <line x1="9" y1="-5" x2="25" y2="-15" />
        <line x1="-9" y1="5" x2="-25" y2="15" />
        <line x1="9" y1="5" x2="25" y2="15" />
        <line x1="0" y1="10" x2="0" y2="28" />
      </g>
    </svg>
  );
}

export function KafkaLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <circle cx="50" cy="50" r="46" fill="#231f20" />
      {/* simplified K nodes */}
      <g fill="#fff">
        <circle cx="35" cy="50" r="6" />
        <circle cx="62" cy="32" r="6" />
        <circle cx="62" cy="68" r="6" />
        <circle cx="78" cy="50" r="6" />
      </g>
      <g stroke="#fff" strokeWidth="2">
        <line x1="35" y1="50" x2="62" y2="32" />
        <line x1="35" y1="50" x2="62" y2="68" />
        <line x1="62" y1="32" x2="78" y2="50" />
        <line x1="62" y1="68" x2="78" y2="50" />
      </g>
    </svg>
  );
}

export function RedisLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <path d="M50 10 L88 26 L88 70 L50 90 L12 70 L12 26 Z" fill="#dc382d" />
      <ellipse cx="50" cy="34" rx="26" ry="6" fill="#fff" opacity="0.25" />
      <ellipse cx="50" cy="50" rx="26" ry="6" fill="#fff" opacity="0.18" />
      <ellipse cx="50" cy="66" rx="26" ry="6" fill="#fff" opacity="0.12" />
    </svg>
  );
}

export function PostgresLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <ellipse cx="50" cy="22" rx="32" ry="8" fill="#336791" />
      <path d="M18 22 L18 78 Q18 88 50 88 Q82 88 82 78 L82 22" fill="#336791" />
      <ellipse cx="50" cy="22" rx="32" ry="8" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" />
      <ellipse cx="50" cy="46" rx="32" ry="8" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.5" />
      <text x="50" y="74" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff"
            fontFamily="JetBrains Mono, monospace">SQL</text>
    </svg>
  );
}

export function TomcatLogo({ size = 80, style }) {
  // generic application server rack
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <rect x="14" y="14" width="72" height="72" rx="4" fill="#3a3a3a" stroke="#1a1a1a" strokeWidth="2" />
      <g fill="#f5a623">
        <rect x="22" y="24" width="56" height="8" rx="2" />
        <rect x="22" y="38" width="56" height="8" rx="2" />
        <rect x="22" y="52" width="56" height="8" rx="2" />
      </g>
      <circle cx="74" cy="70" r="3" fill="#6db33f" />
      <circle cx="64" cy="70" r="3" fill="#6db33f" />
      <text x="26" y="76" fontSize="9" fontWeight="700" fill="#888"
            fontFamily="JetBrains Mono, monospace">TOMCAT</text>
    </svg>
  );
}

export function GitLogo({ size = 80, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <rect x="14" y="14" width="72" height="72" rx="12" transform="rotate(45 50 50)" fill="#f05033" />
      <g stroke="#fff" strokeWidth="4" fill="#fff">
        <circle cx="50" cy="32" r="4" />
        <circle cx="36" cy="50" r="4" />
        <circle cx="58" cy="58" r="4" />
        <line x1="50" y1="32" x2="50" y2="58" />
        <line x1="36" y1="50" x2="58" y2="58" />
      </g>
    </svg>
  );
}

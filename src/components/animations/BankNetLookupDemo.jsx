// BankNetLookupDemo.jsx — Bank Net customer lookup animation
// Adapted from design_handoff_bank_net_lookup: scenes.jsx + app.jsx
import React from 'react';
import { Easing, interpolate, clamp, useTime, Stage } from './animations.jsx';

// ── Tokens ──────────────────────────────────────────────────────────────────
const T = {
  bg:          '#efeae0',
  paper:       '#ffffff',
  panel:       '#f7f4ee',
  ink:         '#0d1422',
  ink2:        '#4a5468',
  ink3:        '#8a91a1',
  line:        '#e6dfce',
  line2:       '#cfc6b1',
  brand:       '#172033',
  brandInk:    '#e8e3d4',
  accent:      '#2a5fa0',
  gold:        '#b88a3d',
  goldSoft:    '#f3e6c7',
  silver:      '#8a93a0',
  success:     '#1f7a52',
  successSoft: '#d8eee0',
  warn:        '#c47a3a',
  warnSoft:    '#f8e8d0',
  danger:      '#b53a3a',
  dangerSoft:  '#f3d8d3',
};

const F = {
  sans:  "'Inter', system-ui, sans-serif",
  mono:  "'JetBrains Mono', ui-monospace, monospace",
  serif: "'Fraunces', Georgia, serif",
};

// ── Customer data ───────────────────────────────────────────────────────────
const CUSTOMERS = [
  { name: 'James Okafor',   initials: 'JO', accId: 'ACC-3304-7791', tier: 'Gold',     joined: 'Aug 2021', status: 'Active' },
  { name: 'Maria L. Chen',  initials: 'MC', accId: 'ACC-8420-1156', tier: 'Platinum', joined: 'Mar 2019', status: 'Active', highlight: true },
  { name: 'Anya Petrova',   initials: 'AP', accId: 'ACC-9921-4408', tier: 'Silver',   joined: 'Jan 2024', status: 'Active' },
  { name: 'Ethan Vargas',   initials: 'EV', accId: 'ACC-5517-2208', tier: 'Gold',     joined: 'Oct 2020', status: 'Active' },
  { name: 'Priya Raman',    initials: 'PR', accId: 'ACC-4408-9930', tier: 'Platinum', joined: 'Jun 2017', status: 'Active' },
  { name: 'David Reinhart', initials: 'DR', accId: 'ACC-6612-3315', tier: 'Silver',   joined: 'Feb 2023', status: 'Frozen' },
];

const MARIA = {
  name:            'Maria L. Chen',
  initials:        'MC',
  accountId:       'ACC-8420-1156',
  tier:            'Platinum',
  joined:          'March 14, 2019',
  tenure:          '7 years',
  credit:          { brand: 'VISA SIGNATURE', last4: '4729', exp: '09 / 27' },
  debit:           { brand: 'DEBIT',          last4: '8814', exp: '04 / 28' },
  email:           'm.chen@northwind-mail.com',
  phone:           '+1 (415) 555 · 0188',
  branch:          'San Francisco — Embarcadero',
  status:          'In good standing',
  balanceChecking: '$ 48,212.04',
  balanceSavings:  '$ 184,950.71',
};

const TICKET = {
  id:       'TKT-22409',
  title:    'Disputed Visa charge — $284.50',
  filed:    'Jun 02, 2026 · 10:14',
  channel:  'Mobile app',
  status:   'Under review',
  merchant: 'MERCHANT EU 2031 · BERLIN',
  note:     'Unrecognized transaction. Customer confirms card in possession; last known use Jun 01 at local merchant.',
};

// ── Tiny atoms ──────────────────────────────────────────────────────────────
function Pill({ children, color = T.ink2, bg = T.panel, border = T.line }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      background: bg, color, border: `1px solid ${border}`,
      fontFamily: F.sans, fontSize: 13, fontWeight: 600, letterSpacing: '0.01em',
      whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

function Dot({ color, size = 8 }) {
  return <span style={{ width: size, height: size, borderRadius: 999, background: color, display: 'inline-block' }}/>;
}

function tierStyle(tier) {
  if (tier === 'Platinum') return { color: '#6a4d12', bg: T.goldSoft,  border: '#e2cf99', dot: T.gold   };
  if (tier === 'Gold')     return { color: '#735210', bg: '#f9eed4',   border: '#e9d59a', dot: '#cfa14a' };
  return                          { color: '#3f4654', bg: '#eaeaea',   border: '#d4d4d4', dot: T.silver  };
}

function TierBadge({ tier }) {
  const s = tierStyle(tier);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '4px 10px 4px 8px', borderRadius: 6,
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      fontFamily: F.sans, fontSize: 13, fontWeight: 600, letterSpacing: '0.02em',
    }}>
      <Dot color={s.dot} size={7}/>
      {tier}
    </span>
  );
}

function StatusPill({ status }) {
  const isActive = status === 'Active' || status === 'In good standing';
  const c  = isActive ? T.success : T.warn;
  const bg = isActive ? T.successSoft : T.warnSoft;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '4px 12px', borderRadius: 999,
      background: bg, color: c, fontFamily: F.sans, fontSize: 13, fontWeight: 600,
    }}>
      <Dot color={c} size={7}/>
      {status}
    </span>
  );
}

function Avatar({ initials, size = 36, bg = '#26344f', color = '#f1ead5' }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 2,
      background: bg, color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: F.sans, fontWeight: 600, fontSize: size * 0.42,
      letterSpacing: '0.02em', flexShrink: 0,
    }}>{initials}</div>
  );
}

// ── Dashboard chrome ────────────────────────────────────────────────────────
function TopBar() {
  return (
    <div style={{
      height: 72, background: T.paper,
      borderBottom: `1px solid ${T.line}`,
      display: 'flex', alignItems: 'center',
      padding: '0 40px', gap: 40,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 30, height: 30, borderRadius: 6, background: T.brand,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: T.brandInk, fontFamily: F.serif, fontWeight: 600, fontSize: 18,
        }}>B</div>
        <div style={{ fontFamily: F.serif, fontSize: 20, fontWeight: 600, color: T.ink, letterSpacing: '0.08em' }}>
          BANK NET
        </div>
        <div style={{
          fontFamily: F.sans, fontSize: 11, fontWeight: 600,
          color: T.ink3, letterSpacing: '0.16em',
          paddingLeft: 12, marginLeft: 4, borderLeft: `1px solid ${T.line}`,
        }}>RELATIONSHIP CONSOLE</div>
      </div>

      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {['Overview', 'Customers', 'Accounts', 'Transactions', 'Reports'].map(item => (
          <div key={item} style={{
            fontFamily: F.sans, fontSize: 14,
            fontWeight: item === 'Customers' ? 600 : 500,
            color: item === 'Customers' ? T.ink : T.ink2,
            position: 'relative', paddingBottom: 24, marginBottom: -24,
            borderBottom: item === 'Customers' ? `2px solid ${T.ink}` : '2px solid transparent',
          }}>{item}</div>
        ))}
      </div>

      <div style={{ flex: 1 }}/>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 14px', background: T.panel,
        border: `1px solid ${T.line}`, borderRadius: 8, width: 280,
        fontFamily: F.sans, fontSize: 13, color: T.ink3,
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="6" cy="6" r="4.5" stroke={T.ink3} strokeWidth="1.5"/>
          <path d="M9.5 9.5l3 3" stroke={T.ink3} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        Search customers, accounts, tickets…
        <div style={{ flex: 1 }}/>
        <span style={{ fontFamily: F.mono, fontSize: 11, color: T.ink3 }}>⌘K</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M14 7.5a5 5 0 10-10 0v3l-1.5 2.5h13L14 10.5v-3z" stroke={T.ink2} strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M7 14.5a2 2 0 004 0" stroke={T.ink2} strokeWidth="1.5"/>
        </svg>
        <Avatar initials="LS" size={32} bg="#3b4a68"/>
      </div>
    </div>
  );
}

// ── List view ───────────────────────────────────────────────────────────────
function ListView({ highlightRow = -1, fadeBeyond = false }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.bg,
      padding: '40px 60px', display: 'flex', flexDirection: 'column', gap: 28,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div style={{
            fontFamily: F.sans, fontSize: 12, fontWeight: 600,
            color: T.ink3, letterSpacing: '0.18em', marginBottom: 10,
          }}>CUSTOMERS · WEST REGION</div>
          <div style={{
            fontFamily: F.serif, fontSize: 44, fontWeight: 600,
            color: T.ink, letterSpacing: '-0.01em', lineHeight: 1.05,
          }}>Customer Records</div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Pill>Filters · 2</Pill>
          <Pill>Sort · Last activity</Pill>
          <div style={{
            padding: '10px 18px', background: T.ink, color: T.bg,
            fontFamily: F.sans, fontSize: 13, fontWeight: 600, borderRadius: 8,
          }}>+ New customer</div>
        </div>
      </div>

      <div style={{
        background: T.paper, border: `1px solid ${T.line}`,
        borderRadius: 14, overflow: 'hidden',
        boxShadow: '0 1px 0 rgba(20,20,20,0.02)',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr 1.2fr 1fr 1fr 1fr 0.6fr',
          padding: '16px 28px', background: T.panel,
          borderBottom: `1px solid ${T.line}`,
          fontFamily: F.sans, fontSize: 11, fontWeight: 700,
          color: T.ink3, letterSpacing: '0.16em',
        }}>
          <div>CUSTOMER</div>
          <div>ACCOUNT ID</div>
          <div>MEMBERSHIP</div>
          <div>JOINED</div>
          <div>STATUS</div>
          <div style={{ textAlign: 'right' }}>ISSUES</div>
        </div>

        {CUSTOMERS.map((c, i) => {
          const isHL = i === highlightRow;
          const dim  = fadeBeyond && !isHL ? 0.25 : 1;
          return (
            <div key={c.accId} style={{
              display: 'grid',
              gridTemplateColumns: '1.6fr 1.2fr 1fr 1fr 1fr 0.6fr',
              padding: '20px 28px', alignItems: 'center',
              borderBottom: i === CUSTOMERS.length - 1 ? 'none' : `1px solid ${T.line}`,
              background: isHL ? '#fbf6e8' : 'transparent',
              boxShadow: isHL ? `inset 3px 0 0 ${T.gold}` : 'none',
              opacity: dim, transition: 'background 200ms, opacity 200ms',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Avatar initials={c.initials} size={36}/>
                <div>
                  <div style={{ fontFamily: F.sans, fontSize: 15, fontWeight: 600, color: T.ink }}>{c.name}</div>
                  <div style={{ fontFamily: F.sans, fontSize: 12, color: T.ink3, marginTop: 2 }}>Personal · Premier</div>
                </div>
              </div>
              <div style={{ fontFamily: F.mono, fontSize: 13, color: T.ink2, fontWeight: 500 }}>{c.accId}</div>
              <div><TierBadge tier={c.tier}/></div>
              <div style={{ fontFamily: F.sans, fontSize: 14, color: T.ink2 }}>{c.joined}</div>
              <div><StatusPill status={c.status}/></div>
              <div style={{
                textAlign: 'right', fontFamily: F.mono, fontSize: 14,
                color: c.highlight ? T.warn : T.ink3, fontWeight: 600,
              }}>
                {c.highlight ? '1' : '—'}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        display: 'flex', justifyContent: 'space-between',
        fontFamily: F.sans, fontSize: 12, color: T.ink3, padding: '0 4px',
      }}>
        <div>Showing 6 of 2,184 records · last sync 12 sec ago</div>
        <div style={{ display: 'flex', gap: 18, fontFamily: F.mono }}>
          <span>◀</span><span>1 / 364</span><span>▶</span>
        </div>
      </div>
    </div>
  );
}

// ── Detail view components ──────────────────────────────────────────────────
function FieldRow({ label, value, mono = false, reveal = 1, delay = 0 }) {
  const r     = clamp((reveal - delay) / Math.max(0.001, 1 - delay), 0, 1);
  const eased = Easing.easeOutCubic(r);
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24,
      padding: '20px 0', borderBottom: `1px solid ${T.line}`,
      alignItems: 'center',
      opacity: eased, transform: `translateY(${(1 - eased) * 8}px)`,
    }}>
      <div style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, color: T.ink3, letterSpacing: '0.18em' }}>
        {label}
      </div>
      <div style={{
        fontFamily: mono ? F.mono : F.sans, fontSize: 17, fontWeight: 500,
        color: T.ink, letterSpacing: mono ? '0.02em' : 0,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>{value}</div>
    </div>
  );
}

function CardChip({ brand, last4, exp, color = '#1b2845' }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 16,
      padding: '12px 16px', background: color, color: '#f1ead5',
      borderRadius: 10, fontFamily: F.mono, minWidth: 320,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        width: 28, height: 22, borderRadius: 4, flexShrink: 0,
        background: 'linear-gradient(135deg, #d8c178, #a17e30)',
      }}/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ fontSize: 10, letterSpacing: '0.18em', opacity: 0.7 }}>{brand}</div>
        <div style={{ fontSize: 16, letterSpacing: '0.14em', fontWeight: 500 }}>•••• •••• •••• {last4}</div>
      </div>
      <div style={{ flex: 1 }}/>
      <div style={{ fontSize: 11, letterSpacing: '0.1em', opacity: 0.7 }}>EXP {exp}</div>
    </div>
  );
}

function DetailHeader({ progress }) {
  const p = Easing.easeOutCubic(clamp(progress, 0, 1));
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 24,
      padding: '32px 40px 28px', borderBottom: `1px solid ${T.line}`,
      opacity: p, transform: `translateY(${(1 - p) * 10}px)`,
    }}>
      <Avatar initials={MARIA.initials} size={72} bg="#26344f"/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, color: T.ink3, letterSpacing: '0.18em' }}>
          CUSTOMERS  ›  M. CHEN
        </div>
        <div style={{ fontFamily: F.serif, fontSize: 38, fontWeight: 600, color: T.ink, letterSpacing: '-0.01em', lineHeight: 1.0 }}>
          {MARIA.name}
        </div>
        <div style={{ fontFamily: F.sans, fontSize: 14, color: T.ink2, marginTop: 4, display: 'flex', gap: 18, alignItems: 'center' }}>
          <span>{MARIA.email}</span>
          <span style={{ color: T.line2 }}>·</span>
          <span>{MARIA.phone}</span>
          <span style={{ color: T.line2 }}>·</span>
          <span>{MARIA.branch}</span>
        </div>
      </div>
      <div style={{ flex: 1 }}/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }}>
        <TierBadge tier={MARIA.tier}/>
        <StatusPill status={MARIA.status}/>
      </div>
    </div>
  );
}

function AccountInfoCard({ fieldsRevealed }) {
  const fieldT = (i) => clamp(fieldsRevealed - i, 0, 1);
  return (
    <div style={{
      background: T.paper, border: `1px solid ${T.line}`,
      borderRadius: 14, padding: '6px 32px 24px', flex: 1,
    }}>
      <div style={{
        padding: '24px 0 8px',
        fontFamily: F.serif, fontSize: 22, fontWeight: 600,
        color: T.ink, letterSpacing: '-0.005em',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        Account information
        <span style={{
          fontFamily: F.mono, fontSize: 11, color: T.ink3, letterSpacing: '0.16em', fontWeight: 600,
          padding: '3px 8px', border: `1px solid ${T.line}`, borderRadius: 4, marginLeft: 6,
        }}>VERIFIED · KYC</span>
      </div>

      <FieldRow
        label="ACCOUNT ID" mono
        value={
          <>
            <span>{MARIA.accountId}</span>
            <span style={{
              fontFamily: F.sans, fontSize: 11, fontWeight: 600,
              color: T.ink3, letterSpacing: '0.14em',
              padding: '3px 8px', background: T.panel, borderRadius: 4,
            }}>PRIMARY</span>
          </>
        }
        reveal={fieldT(0)}
      />
      <FieldRow
        label="MEMBERSHIP TIER"
        value={
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <TierBadge tier={MARIA.tier}/>
            <span style={{ fontFamily: F.sans, fontSize: 14, color: T.ink2 }}>
              Concierge · Priority support · Lounge access
            </span>
          </div>
        }
        reveal={fieldT(1)}
      />
      <FieldRow
        label="DATE OF JOINING"
        value={
          <>
            <span>{MARIA.joined}</span>
            <span style={{
              fontFamily: F.sans, fontSize: 13, color: T.ink3,
              padding: '3px 10px', background: T.panel, borderRadius: 999,
            }}>{MARIA.tenure} with Bank Net</span>
          </>
        }
        reveal={fieldT(2)}
      />
      <FieldRow label="CREDIT CARD" value={<CardChip {...MARIA.credit} color="#1b2845"/>} reveal={fieldT(3)}/>
      <FieldRow label="DEBIT CARD"  value={<CardChip {...MARIA.debit}  color="#3a2b1f"/>} reveal={fieldT(4)}/>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 16, marginTop: 22,
        opacity: Easing.easeOutCubic(fieldT(5)),
        transform: `translateY(${(1 - fieldT(5)) * 8}px)`,
      }}>
        {[
          { label: 'CHECKING · ****1156', value: MARIA.balanceChecking },
          { label: 'SAVINGS · ****8723',  value: MARIA.balanceSavings  },
        ].map(b => (
          <div key={b.label} style={{
            padding: '16px 18px', background: T.panel,
            border: `1px solid ${T.line}`, borderRadius: 10,
          }}>
            <div style={{
              fontFamily: F.sans, fontSize: 10, fontWeight: 700,
              color: T.ink3, letterSpacing: '0.18em', marginBottom: 6,
            }}>{b.label}</div>
            <div style={{ fontFamily: F.mono, fontSize: 22, fontWeight: 500, color: T.ink, letterSpacing: '-0.005em' }}>
              {b.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IssuePanel({ reveal = 0, focusPulse = 0 }) {
  const p    = Easing.easeOutCubic(clamp(reveal, 0, 1));
  const glow = Easing.easeInOutSine(clamp(focusPulse, 0, 1));
  return (
    <div style={{
      width: 560, background: T.paper, border: `1px solid ${T.line}`,
      borderRadius: 14, padding: '24px 28px 28px',
      display: 'flex', flexDirection: 'column', gap: 18,
      opacity: p, transform: `translateX(${(1 - p) * 30}px)`,
      boxShadow: `0 0 0 ${glow * 4}px rgba(196,122,58,${glow * 0.18})`,
      transition: 'box-shadow 120ms',
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: F.serif, fontSize: 22, fontWeight: 600, color: T.ink }}>Recent activity</div>
        <div style={{ fontFamily: F.sans, fontSize: 12, color: T.ink3, fontWeight: 600, letterSpacing: '0.04em' }}>Past 30 days</div>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <Pill bg={T.warnSoft} color={T.warn} border="#ebd4b2"><Dot color={T.warn} size={7}/> 1 open ticket</Pill>
        <Pill bg={T.successSoft} color={T.success} border="#bfdcc9"><Dot color={T.success} size={7}/> 4 resolved</Pill>
        <Pill>12 logins</Pill>
      </div>

      <div style={{
        background: '#fff8ec', border: `1px solid #ecd5a8`,
        borderRadius: 12, padding: '20px 22px',
        display: 'flex', flexDirection: 'column', gap: 14, position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: 0, width: 4,
          background: T.warn, borderRadius: '12px 0 0 12px',
        }}/>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: F.mono, fontSize: 12, fontWeight: 600, color: T.warn, letterSpacing: '0.1em' }}>
            {TICKET.id}  ·  DISPUTE
          </div>
          <StatusPill status="Under Review"/>
        </div>
        <div style={{ fontFamily: F.sans, fontSize: 18, fontWeight: 600, color: T.ink, letterSpacing: '-0.005em' }}>
          {TICKET.title}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, fontFamily: F.sans, fontSize: 13 }}>
          <div>
            <div style={{ color: T.ink3, fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', marginBottom: 4 }}>FILED</div>
            <div style={{ color: T.ink, fontFamily: F.mono, fontSize: 13 }}>{TICKET.filed}</div>
          </div>
          <div>
            <div style={{ color: T.ink3, fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', marginBottom: 4 }}>CHANNEL</div>
            <div style={{ color: T.ink }}>{TICKET.channel}</div>
          </div>
          <div style={{ gridColumn: '1 / span 2' }}>
            <div style={{ color: T.ink3, fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', marginBottom: 4 }}>MERCHANT</div>
            <div style={{ color: T.ink, fontFamily: F.mono, fontSize: 12, letterSpacing: '0.02em' }}>{TICKET.merchant}</div>
          </div>
        </div>

        <div style={{
          padding: 14, background: '#fff', borderRadius: 8,
          border: `1px solid #ecd5a8`,
          fontFamily: F.sans, fontSize: 13, color: T.ink2, lineHeight: 1.5,
        }}>
          "{TICKET.note}"
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
          <div style={{
            padding: '10px 16px', background: T.ink, color: T.bg,
            fontFamily: F.sans, fontSize: 13, fontWeight: 600, borderRadius: 8,
          }}>Open ticket →</div>
          <div style={{
            padding: '10px 16px', background: T.paper, color: T.ink2,
            fontFamily: F.sans, fontSize: 13, fontWeight: 500,
            borderRadius: 8, border: `1px solid ${T.line}`,
          }}>Reach out</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { id: 'TKT-21772', title: 'Statement reprint request', date: 'May 18' },
          { id: 'TKT-21340', title: 'Travel notice — Japan',     date: 'Apr 02' },
          { id: 'TKT-20988', title: 'Mobile token re-issue',     date: 'Mar 11' },
        ].map(item => (
          <div key={item.id} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '12px 14px', border: `1px solid ${T.line}`, borderRadius: 8,
          }}>
            <Dot color={T.success} size={8}/>
            <div style={{ fontFamily: F.mono, fontSize: 12, color: T.ink3, width: 100 }}>{item.id}</div>
            <div style={{ fontFamily: F.sans, fontSize: 13, color: T.ink, flex: 1 }}>{item.title}</div>
            <div style={{ fontFamily: F.sans, fontSize: 12, color: T.ink3 }}>{item.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailView({ headerR, fieldsRevealed, issueR, issuePulse }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <DetailHeader progress={headerR}/>
      <div style={{ flex: 1, padding: '32px 40px', display: 'flex', gap: 28, alignItems: 'flex-start' }}>
        <AccountInfoCard fieldsRevealed={fieldsRevealed}/>
        <IssuePanel reveal={issueR} focusPulse={issuePulse}/>
      </div>
    </div>
  );
}

// ── Cursor ──────────────────────────────────────────────────────────────────
function Cursor({ x, y, opacity = 1, clicking = false }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: 'translate(-2px, -2px)', pointerEvents: 'none',
      opacity, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))', transition: 'opacity 200ms',
    }}>
      {clicking && (
        <div style={{
          position: 'absolute', left: -18, top: -18, width: 42, height: 42, borderRadius: 999,
          border: `2px solid ${T.gold}`, opacity: 0.6,
        }}/>
      )}
      <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
        <path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 16 L22 16 Z"
              fill="#fff" stroke={T.ink} strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

// ── Camera rig ──────────────────────────────────────────────────────────────
function Camera({ children, scale = 1, x = 0, y = 0, origin = '50% 50%' }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
      transformOrigin: origin, willChange: 'transform',
    }}>
      {children}
    </div>
  );
}

function Vignette() {
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      boxShadow: 'inset 0 0 200px rgba(0,0,0,0.18)',
    }}/>
  );
}

function Caption({ text, sub }) {
  return (
    <div style={{
      position: 'absolute', left: 60, bottom: 48,
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '12px 18px 12px 14px',
      background: 'rgba(13,20,34,0.92)', backdropFilter: 'blur(8px)',
      borderRadius: 10, color: T.bg, fontFamily: F.sans, pointerEvents: 'none',
      boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
    }}>
      <Dot color={T.gold} size={8}/>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', color: T.gold, opacity: 0.9 }}>{sub}</div>
        <div style={{ fontSize: 15, fontWeight: 500, marginTop: 2 }}>{text}</div>
      </div>
    </div>
  );
}

// ── Timeline keyframes (from app.jsx) ───────────────────────────────────────
const STAGE_W  = 1920;
const STAGE_H  = 1080;
const DURATION = 20;

const camScale = interpolate(
  [0,   0.4, 2.6, 3.7, 4.4, 10.8, 12.5, 17.5, 19.5, 20],
  [1.0, 1.0, 1.04, 1.16, 1.0, 1.04, 1.07, 1.05, 0.96, 0.96],
  Easing.easeInOutCubic
);
const camOX = interpolate(
  [0,  2.6, 3.7, 4.4, 10.8, 12.5, 17.5, 19.5, 20],
  [50, 50,  24,  50,  35,   72,   72,   50,   50],
  Easing.easeInOutCubic
);
const camOY = interpolate(
  [0,  2.6, 3.7, 4.4, 10.8, 12.5, 17.5, 19.5, 20],
  [50, 38,  36,  50,  52,   54,   54,   50,   50],
  Easing.easeInOutCubic
);

const cursorX = interpolate(
  [0,    2.7,  3.55, 3.95, 4.2],
  [1700, 1700, 440,  440,  -200],
  Easing.easeInOutCubic
);
const cursorY = interpolate(
  [0,   2.7,  3.55, 3.95, 4.2],
  [900, 900,  370,  370,  600],
  Easing.easeInOutCubic
);
const cursorOpacity = interpolate(
  [0, 2.7, 2.9, 3.85, 4.05],
  [0, 0,   1,   1,    0],
  Easing.easeOutCubic
);
const isClicking = (t) => t > 3.50 && t < 3.85;

const listOpacity   = interpolate([0, 0.3, 3.7, 4.2], [0, 1, 1, 0], Easing.easeInOutCubic);
const detailOpacity = interpolate([0, 4.0, 4.6],       [0, 0, 1],   Easing.easeInOutCubic);

const fieldsRevealed = interpolate(
  [4.6, 5.2, 6.0, 6.8, 7.6, 8.6, 9.6],
  [0,   1,   2,   3,   4,   5,   6],
  Easing.easeOutCubic
);
const headerReveal = interpolate([4.2, 4.9], [0, 1], Easing.easeOutCubic);

const issueReveal = interpolate([10.6, 11.8], [0, 1], Easing.easeOutCubic);
const issuePulse  = interpolate([11.8, 12.4, 13.2], [0, 1, 0], Easing.easeInOutSine);

const highlightOn = (t) => (t > 3.45 && t < 4.2) ? 1 : -1;

function captionFor(t) {
  if (t < 0.4)  return null;
  if (t < 2.6)  return { sub: 'STEP 1', text: 'Review the customer ledger' };
  if (t < 4.2)  return { sub: 'STEP 2', text: 'Open record — Maria L. Chen' };
  if (t < 10.5) return { sub: 'STEP 3', text: 'Identity, cards, and tenure' };
  if (t < 17.0) return { sub: 'STEP 4', text: 'Open ticket flagged — Under Review' };
  return               { sub: 'STEP 5', text: 'Record verified · ready for service' };
}

// ── Scene root ──────────────────────────────────────────────────────────────
function BankNetScene() {
  const t = useTime();

  const cam    = { scale: camScale(t), ox: camOX(t), oy: camOY(t) };
  const cursor = { x: cursorX(t), y: cursorY(t), opacity: cursorOpacity(t), clicking: isClicking(t) };
  const lOp    = listOpacity(t);
  const dOp    = detailOpacity(t);
  const fr     = fieldsRevealed(t);
  const hr     = headerReveal(t);
  const ir     = issueReveal(t);
  const ip     = issuePulse(t);
  const cap    = captionFor(t);
  const hl     = highlightOn(t);

  return (
    <div style={{ position: 'absolute', inset: 0, background: T.bg, overflow: 'hidden' }}>
      <Camera scale={cam.scale} origin={`${cam.ox}% ${cam.oy}%`}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0 }}>
          <TopBar/>
        </div>

        <div style={{ position: 'absolute', left: 0, right: 0, top: 72, bottom: 0 }}>
          {lOp > 0.01 && (
            <div style={{ position: 'absolute', inset: 0, opacity: lOp }}>
              <ListView highlightRow={hl} fadeBeyond={hl >= 0}/>
            </div>
          )}
          {dOp > 0.01 && (
            <div style={{ position: 'absolute', inset: 0, opacity: dOp }}>
              <DetailView headerR={hr} fieldsRevealed={fr} issueR={ir} issuePulse={ip}/>
            </div>
          )}
        </div>

        <Cursor x={cursor.x} y={cursor.y} opacity={cursor.opacity} clicking={cursor.clicking}/>
      </Camera>

      {cap && <Caption sub={cap.sub} text={cap.text}/>}
      <Vignette/>
    </div>
  );
}

// ── Public component ────────────────────────────────────────────────────────
export default function BankNetLookupDemo({
  showControls = true,
  loop         = true,
  autoplay     = true,
  persistKey   = 'folioBankNetLookup',
} = {}) {
  return (
    <Stage
      width={STAGE_W}
      height={STAGE_H}
      duration={DURATION}
      background={T.bg}
      persistKey={persistKey}
      showControls={showControls}
      loop={loop}
      autoplay={autoplay}
    >
      <BankNetScene/>
    </Stage>
  );
}

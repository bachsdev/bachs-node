import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import { fontFaceCss, fonts } from '../theme';
import e from './edit.json';

// "The briefing": discount codes announced as if Bachs were declassifying a state
// secret. Mock-serious: a priority notification, a typewritten line, the requests
// flashing past and stamped as logged, a memo, a beat of silence, the reveal, the
// product as evidence exhibits, and WHAT A BACHS FRIDAY with the wordmark in place of
// BLACK. Square, for X.

export const BRIEFING_TOTAL = e.total;

const IO = Easing.bezier(0.4, 0, 0.2, 1);
const OUT = Easing.bezier(0.05, 0.7, 0.1, 1);
const k = (f: number, a: number, z: number, easing = IO) => interpolate(f, [a, z], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });
const RED = '#e5484d';
const between = (f: number, a: number, z: number) => f >= a && f < z;

// ---------- texture and HUD ----------

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="1080" height="1080" style={{ position: 'absolute', opacity: 0.09, mixBlendMode: 'screen' }}>
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 9} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1080" filter="url(#g)" />
      </svg>
      <AbsoluteFill style={{ backgroundImage: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.025) 0 1px, transparent 1px 4px)' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 75% at 50% 50%, transparent 55%, rgba(0,0,0,0.6) 100%)' }} />
    </AbsoluteFill>
  );
};

const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const shown = k(f, 4, 20) * (1 - k(f, e.final - 12, e.final));
  const dim = between(f, e.beat[0], e.beat[1]) ? 0.35 : 1;
  const secs = Math.floor(f / 30);
  const tc = `09:00:${String(secs).padStart(2, '0')}:${String(f % 30).padStart(2, '0')}`;
  const declass = k(f, e.stampReveal, e.stampReveal + 10);
  return (
    <AbsoluteFill style={{ fontFamily: fonts.mono, fontSize: 19, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.55)', opacity: shown * dim }}>
      <div style={{ position: 'absolute', left: 44, top: 40 }}>BACHS // BRIEFING 1127</div>
      <div style={{ position: 'absolute', right: 44, top: 40, fontVariantNumeric: 'tabular-nums' }}>
        <span style={{ color: RED, opacity: f % 30 < 18 ? 1 : 0.2 }}>●</span> 27.11.2026 {tc}
      </div>
      <div style={{ position: 'absolute', left: 44, bottom: 40 }}>
        CLASSIFICATION:{' '}
        <span style={{ position: 'relative', color: declass > 0 ? 'rgba(255,255,255,0.35)' : RED }}>
          TOP SECRET
          <span style={{ position: 'absolute', left: 0, top: '52%', height: 2, width: `${declass * 100}%`, background: 'rgba(255,255,255,0.7)' }} />
        </span>
        {declass > 0 && <span style={{ marginLeft: 12, color: '#ffffff', opacity: declass }}>DECLASSIFIED</span>}
      </div>
    </AbsoluteFill>
  );
};

const Stamp: React.FC<{ at: number; text: string; x: number; y: number; rot: number }> = ({ at, text, x, y, rot }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = k(f, at, at + 5, Easing.bezier(0.6, 0, 1, 1));
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${1.7 - 0.7 * t})`, opacity: Math.min(1, t * 1.6) * 0.92, border: `6px solid ${RED}`, borderRadius: 10, padding: '8px 22px', fontFamily: fonts.mono, fontWeight: 700, fontSize: 40, letterSpacing: '0.14em', color: RED, whiteSpace: 'nowrap' }}>
      {text}
    </div>
  );
};

// ---------- the beats ----------

const Notification: React.FC = () => {
  const f = useCurrentFrame();
  if (f < e.notify - 2 || f > 96) return null;
  const t = k(f, e.notify, e.notify + 12, OUT) * (1 - k(f, 82, 94));
  return (
    <div style={{ position: 'absolute', left: 150, right: 150, top: 380, transform: `translateY(${(1 - k(f, e.notify, e.notify + 12, OUT)) * -60}px)`, opacity: t, background: 'rgba(36,36,42,0.92)', borderRadius: 28, padding: '26px 30px', display: 'flex', gap: 22, alignItems: 'flex-start', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', fontFamily: fonts.sans, color: '#fff' }}>
      <div style={{ width: 64, height: 64, borderRadius: 15, background: '#000', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <Img src={staticFile('brand/logo-white.png')} style={{ width: 48 }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: 'rgba(255,255,255,0.55)' }}>
          BACHS<span>now</span>
        </div>
        <div style={{ marginTop: 6, fontSize: 30, fontWeight: 600 }}>Priority: critical</div>
        <div style={{ marginTop: 4, fontSize: 27, color: 'rgba(255,255,255,0.82)' }}>A request has been escalated to the highest level.</div>
      </div>
    </div>
  );
};

const Typed: React.FC = () => {
  const f = useCurrentFrame();
  if (f < e.typeFrom - 4 || f > 212) return null;
  const n = e.typed.filter((x) => f >= x).length;
  const out = k(f, 200, 210);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - out }}>
      <div style={{ width: 860, fontFamily: fonts.mono, fontSize: 54, lineHeight: 1.35, color: '#fff', textAlign: 'left' }}>
        {e.line.slice(0, n)}
        <span style={{ display: 'inline-block', width: 30, height: 58, verticalAlign: '-10px', marginLeft: 4, background: '#fff', opacity: f % 20 < 12 ? 0.85 : 0.1 }} />
      </div>
    </AbsoluteFill>
  );
};

type Req = { kind: 'chat' | 'email'; text: string };
const REQUESTS: Req[] = [
  { kind: 'chat', text: 'Discount codes?' },
  { kind: 'email', text: 'Promo codes?' },
  { kind: 'chat', text: 'Can we add coupons to checkout?' },
  { kind: 'chat', text: 'any update on coupons' },
  { kind: 'email', text: 'Black Friday is coming. Discount codes??' },
  { kind: 'chat', text: 'DISCOUNT CODES. PLEASE.' },
];
const Redacted: React.FC<{ w: number }> = ({ w }) => <span style={{ display: 'inline-block', width: w, height: 22, background: '#111', verticalAlign: '-3px', borderRadius: 3 }} />;

const Flashes: React.FC = () => {
  const f = useCurrentFrame();
  const i = e.flashes.filter((x) => f >= x).length - 1;
  if (i < 0 || f >= e.flashEnd) return null;
  const at = e.flashes[i];
  const r = REQUESTS[i];
  const t = k(f, at, at + 4, OUT);
  const rot = (random(`r${i}`) - 0.5) * 7;
  const dx = (random(`x${i}`) - 0.5) * 160;
  const dy = (random(`y${i}`) - 0.5) * 120;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${1.12 - 0.12 * t})`, opacity: t, width: 760, background: '#f4f4f6', borderRadius: 20, padding: '26px 30px', fontFamily: fonts.sans, color: '#141418', boxShadow: '0 30px 90px rgba(0,0,0,0.7)', position: 'relative' }}>
        {r.kind === 'email' ? (
          <>
            <div style={{ fontSize: 22, color: '#6b6b75' }}>
              From: <Redacted w={260} />
            </div>
            <div style={{ marginTop: 10, fontSize: 22, color: '#6b6b75' }}>To: support@bachs.io</div>
            <div style={{ marginTop: 18, fontSize: 42, fontWeight: 600 }}>Subject: {r.text}</div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: '#6b6b75' }}>
              <span style={{ width: 40, height: 40, borderRadius: 20, background: '#c9c9d1' }} />
              <Redacted w={200} /> · Merchant
            </div>
            <div style={{ marginTop: 18, display: 'inline-block', background: '#3672ea', color: '#fff', borderRadius: 22, padding: '16px 24px', fontSize: 44, fontWeight: 500 }}>{r.text}</div>
          </>
        )}
        <div style={{ position: 'absolute', right: 190, bottom: 6 }}>
          <Stamp at={at + 3} text="REQUEST LOGGED" x={0} y={0} rot={-9} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Statement: React.FC<{ from: number; to: number; children: React.ReactNode; stamp: string; stampAt: number }> = ({ from, to, children, stamp, stampAt }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const t = k(f, from, from + 14, OUT);
  const out = k(f, to - 10, to);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: (1 - out) * t }}>
      <div style={{ position: 'relative', textAlign: 'center', fontFamily: fonts.sans, color: '#fff', transform: `scale(${1.04 - 0.04 * k(f, from, to, Easing.linear)})` }}>
        {children}
        <div style={{ position: 'absolute', right: -30, bottom: -70 }}>
          <Stamp at={stampAt} text={stamp} x={0} y={0} rot={-8} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- the evidence ----------

const ui = { ink: '#16161a', muted: '#6e6f78', line: '#e4e4e9', green: '#1f9d55', greenBg: '#e3f5ea', blue: '#3b5bdb' };
const Box: React.FC<{ children: React.ReactNode; w?: number }> = ({ children, w = 300 }) => (
  <div style={{ width: w, padding: '10px 16px', borderRadius: 10, border: `2px solid ${ui.line}`, fontSize: 26, background: '#fff' }}>{children}</div>
);
const Tick: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, marginTop: 14 }}>
    <span style={{ width: 28, height: 28, borderRadius: 7, background: ui.blue, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    </span>
    {children}
  </div>
);
const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ fontSize: 17, letterSpacing: '0.08em', color: ui.muted, marginTop: 20, marginBottom: 8 }}>{children}</div>;
const Pill: React.FC<{ off?: boolean }> = ({ off }) => (
  <span style={{ marginLeft: 12, padding: '2px 10px', borderRadius: 7, background: off ? '#efeff2' : ui.greenBg, color: off ? ui.muted : ui.green, fontSize: 20, fontWeight: 500, fontFamily: fonts.sans }}>{off ? 'Off' : 'Active'}</span>
);

const ExhibitCreate: React.FC = () => (
  <div style={{ width: 640 }}>
    <div style={{ fontSize: 38, fontWeight: 600 }}>Create a discount</div>
    <Label>NAME</Label>
    <Box w={420}>Launch</Box>
    <Label>PERCENT OFF</Label>
    <Box w={180}>25 %</Box>
    <Label>CODE</Label>
    <Box w={420}><span style={{ fontFamily: fonts.mono }}>LAUNCH25</span></Box>
    <Tick>Limit how many times it can be used · 100</Tick>
    <Tick>Once per customer</Tick>
  </div>
);
const ExhibitCheckout: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const applied = f >= at + 26;
  const t = k(f, at + 26, at + 36);
  return (
    <div style={{ width: 640, fontSize: 28 }}>
      <div style={{ color: ui.muted }}>Course</div>
      <div style={{ position: 'relative', height: 96, overflow: 'hidden', fontSize: 84, fontWeight: 700, letterSpacing: '-0.04em' }}>
        <div style={{ position: 'absolute', transform: `translateY(${-t * 96}px)`, opacity: 1 - t }}>$20.00</div>
        <div style={{ position: 'absolute', transform: `translateY(${(1 - t) * 96}px)`, opacity: t }}>$15.00</div>
      </div>
      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', color: ui.muted }}>Course<span>$20.00</span></div>
      {applied ? (
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: ui.muted, display: 'flex', alignItems: 'center', gap: 12 }}>
            Discount<span style={{ padding: '2px 12px', borderRadius: 999, background: '#efeff2', color: ui.ink, fontSize: 22, fontWeight: 600 }}>SAVE25 ⊗</span>
          </span>
          −$5.00
        </div>
      ) : (
        <>
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>Promo code<span style={{ fontWeight: 400, color: ui.muted }}>Cancel</span></div>
          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 8px 8px 18px', borderRadius: 10, border: `2px solid ${ui.line}`, fontFamily: fonts.mono }}>
            {'SAVE25'.slice(0, Math.max(0, Math.min(6, Math.floor((f - at - 4) / 3))))}
            <span style={{ fontFamily: fonts.sans, padding: '6px 16px', borderRadius: 8, border: `2px solid ${ui.line}`, fontSize: 22 }}>Apply</span>
          </div>
        </>
      )}
      <div style={{ marginTop: 18, paddingTop: 14, borderTop: `2px solid ${ui.line}`, display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
        Total due<span>{applied ? '$15.00' : '$20.00'}</span>
      </div>
    </div>
  );
};
const ExhibitCodes: React.FC = () => (
  <div style={{ width: 660 }}>
    <div style={{ fontSize: 38, fontWeight: 600 }}>Launch · 25% off</div>
    {[
      ['LAUNCH25', 'Used 37 of 100 · Ends 31 Dec 2026', false],
      ['NEWSLETTER', 'Used 12 · Once per customer · New customers only', false],
      ['EARLYBIRD', 'Used 50', true],
    ].map(([c, d, off]) => (
      <div key={c as string} style={{ marginTop: 22, paddingTop: 18, borderTop: `2px solid ${ui.line}` }}>
        <div style={{ display: 'flex', alignItems: 'center', fontFamily: fonts.mono, fontSize: 30 }}>
          {c}
          <Pill off={off as boolean} />
        </div>
        <div style={{ marginTop: 6, fontSize: 22, color: ui.muted }}>{d}</div>
      </div>
    ))}
  </div>
);

const EXHIBITS = ['A', 'B', 'C'];
const Exhibits: React.FC = () => {
  const f = useCurrentFrame();
  const i = e.exhibits.filter((x) => f >= x).length - 1;
  if (i < 0 || f >= e.final - 6) return null;
  const at = e.exhibits[i];
  const t = k(f, at, at + 8, OUT);
  const rot = [-2.2, 1.6, -1.4][i];
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 44, top: 100, fontFamily: fonts.mono, fontSize: 24, letterSpacing: '0.1em', color: RED, opacity: t }}>EXHIBIT {EXHIBITS[i]}</div>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: `rotate(${rot}deg) scale(${1.08 - 0.08 * t + 0.02 * k(f, at, at + 58, Easing.linear)})`, opacity: t, background: '#fff', borderRadius: 18, padding: '36px 40px', fontFamily: fonts.sans, color: ui.ink, boxShadow: '0 40px 100px rgba(0,0,0,0.75)' }}>
          {i === 0 && <ExhibitCreate />}
          {i === 1 && <ExhibitCheckout at={at} />}
          {i === 2 && <ExhibitCodes />}
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 92, textAlign: 'center', fontFamily: fonts.sans, fontSize: 24, color: 'rgba(255,255,255,0.6)', opacity: k(f, e.exhibits[0] + 10, e.exhibits[0] + 24) }}>
        Percent or fixed amount off, on one-time checkouts and payment links.
      </div>
    </AbsoluteFill>
  );
};

const Final: React.FC = () => {
  const f = useCurrentFrame();
  if (f < e.final) return null;
  const t = k(f, e.final, e.final + 8, OUT);
  const out = k(f, e.total - 14, e.total);
  const rise = (d: number) => ({ opacity: k(f, e.final + d, e.final + d + 12, OUT) });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: fonts.sans, color: '#fff', textAlign: 'center', opacity: 1 - out }}>
      <div style={{ transform: `scale(${1.15 - 0.15 * t})`, opacity: t, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
        <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>WHAT A</div>
        <Img src={staticFile('brand/logo-white.png')} style={{ height: 118 }} />
        <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>FRIDAY.</div>
      </div>
      <div style={{ marginTop: 56, fontSize: 28, color: 'rgba(255,255,255,0.7)', ...rise(16) }}>Discount codes, now on Bachs · docs.bachs.io</div>
    </AbsoluteFill>
  );
};

export const Briefing: React.FC = () => (
  <AbsoluteFill style={{ background: '#060608', overflow: 'hidden' }}>
    <style>{fontFaceCss}</style>
    <Notification />
    <Typed />
    <Flashes />
    <Statement from={e.heard} to={e.beat[0]} stamp="ACKNOWLEDGED" stampAt={e.stampHeard}>
      <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: '-0.03em' }}>We heard you.</div>
      <div style={{ marginTop: 22, fontFamily: fonts.mono, fontSize: 26, color: 'rgba(255,255,255,0.6)' }}>— The Bachs team</div>
    </Statement>
    <Statement from={e.reveal} to={e.exhibits[0] - 2} stamp="DECLASSIFIED" stampAt={e.stampReveal}>
      <div style={{ width: 900, fontSize: 84, fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.03em' }}>Discount codes are now on Bachs.</div>
    </Statement>
    <Exhibits />
    <Final />
    <Hud />
    <Grain />
    <Audio src={staticFile('audio/briefing-mix.wav')} />
  </AbsoluteFill>
);

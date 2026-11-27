import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { fontFaceCss, fonts } from '../theme';
import code from '../teasecode/edit.json';
import glimpse from '../teaseglimpse/edit.json';
import price from '../teaseprice/edit.json';

// Three square teasers for discounts and promo codes, for X. None of them names the
// feature. 1: a code typed into nothing. 2: tight glimpses of the real screens, rebuilt
// crisply from the screenshots in the docs. 3: a checkout total that drops. All three
// end on the same card as the bed's kick comes back.

export const TEASER_TOTAL = code.total;

const IO = Easing.bezier(0.4, 0, 0.2, 1);
const OUT = Easing.bezier(0.05, 0.7, 0.1, 1);
const k = (f: number, a: number, z: number, easing = IO) => interpolate(f, [a, z], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

const EndCard: React.FC<{ dark?: boolean; line: string }> = ({ dark, line }) => {
  const f = useCurrentFrame();
  const a = code.endAt;
  if (f < a - 2) return null;
  const t = k(f, a, a + 16, OUT);
  const rise = (d: number) => ({ opacity: k(f, a + d, a + d + 12, OUT), transform: `translateY(${(1 - k(f, a + d, a + d + 12, OUT)) * 12}px)` });
  const ink = dark ? '#ffffff' : '#16171f';
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: fonts.sans, color: ink, textAlign: 'center' }}>
      <Img src={staticFile(dark ? 'brand/logo-white.png' : 'brand/logo-black.png')} style={{ height: 64, opacity: t, transform: `scale(${0.94 + 0.06 * t})` }} />
      <div style={{ marginTop: 44, fontSize: 64, fontWeight: 500, letterSpacing: '-0.03em', ...rise(8) }}>{line}</div>
      <div style={{ marginTop: 18, fontFamily: fonts.mono, fontSize: 28, color: dark ? 'rgba(255,255,255,0.7)' : 'rgba(22,23,31,0.65)', ...rise(18) }}>docs.bachs.io</div>
    </AbsoluteFill>
  );
};

// ---------- 1. The code ----------

const WORD = 'LAUNCH20';
export const TeaseCode: React.FC = () => {
  const f = useCurrentFrame();
  const n = code.letters.filter((x) => f >= x).length;
  const out = k(f, code.endAt - 30, code.endAt - 4);
  const check = k(f, code.check, code.check + 10, OUT);
  return (
    <AbsoluteFill style={{ background: '#0e0f1c' }}>
      <style>{fontFaceCss}</style>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - out, transform: `scale(${1 - 0.03 * out})` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
          <div style={{ fontFamily: fonts.mono, fontSize: 150, fontWeight: 500, letterSpacing: '0.04em', color: '#ffffff', display: 'flex', alignItems: 'center' }}>
            {[...WORD].slice(0, n).map((ch, i) => {
              const t = k(f, code.letters[i], code.letters[i] + 6, OUT);
              return (
                <span key={i} style={{ display: 'inline-block', opacity: t, transform: `translateY(${(1 - t) * 14}px)` }}>{ch}</span>
              );
            })}
            {f < code.check && <span style={{ display: 'inline-block', width: 8, height: 150, marginLeft: 8, background: '#ffffff', opacity: f % 24 < 14 ? 0.9 : 0.1 }} />}
          </div>
          {check > 0 && (
            <div style={{ width: 96, height: 96, borderRadius: 48, background: '#22c06a', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: check, transform: `scale(${0.6 + 0.4 * check})` }}>
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" strokeDasharray="24" strokeDashoffset={24 * (1 - k(f, code.check + 2, code.check + 14))} />
              </svg>
            </div>
          )}
        </div>
        <div style={{ position: 'absolute', top: 690, left: 0, right: 0, textAlign: 'center', fontFamily: fonts.sans, fontSize: 46, letterSpacing: '-0.02em', color: 'rgba(255,255,255,0.86)', opacity: k(f, code.line, code.line + 20, OUT) }}>
          Your customers have a new word to type.
        </div>
      </AbsoluteFill>
      <EndCard dark line="Out now." />
      <Audio src={staticFile('audio/teasecode-mix.wav')} />
    </AbsoluteFill>
  );
};

// ---------- 2. The glimpses ----------

// Rebuilt from the docs screenshots (the Discounts panel, the Create a discount form and
// the hosted checkout), drawn large and crisp, seen through a shallow focus.
const ui = { ink: '#1b1b1f', muted: '#6e6f78', line: '#e6e6ea', green: '#1f9d55', greenBg: '#e5f6ec', chip: '#f1f1f3', blue: '#3b5bdb' };
const Pill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ marginLeft: 18, padding: '4px 14px', borderRadius: 8, background: ui.greenBg, color: ui.green, fontSize: 30, fontWeight: 500 }}>{children}</span>
);
const Check: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontSize: 40, color: ui.ink, padding: '18px 0' }}>
    <span style={{ width: 40, height: 40, borderRadius: 9, background: ui.blue, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    </span>
    {children}
  </div>
);
const SHOTS: React.ReactNode[] = [
  <div key={0}>
    <div style={{ display: 'flex', alignItems: 'center', fontFamily: fonts.mono, fontSize: 56, color: ui.ink }}>LAUNCH25<Pill>Active</Pill></div>
    <div style={{ marginTop: 16, fontSize: 38, color: ui.muted }}>Used 37 of 100 · Ends 31 Dec 2026</div>
  </div>,
  <div key={1}>
    <div style={{ display: 'flex', alignItems: 'center', fontFamily: fonts.mono, fontSize: 56, color: ui.ink }}>NEWSLETTER<Pill>Active</Pill></div>
    <div style={{ marginTop: 16, fontSize: 38, color: ui.muted }}>Once per customer · New customers only</div>
  </div>,
  <div key={2}>
    <Check>Ends on a date</Check>
    <Check>Limit how many times it can be used</Check>
    <div style={{ marginTop: 14, fontSize: 24, letterSpacing: '0.08em', color: ui.muted }}>TOTAL USES</div>
    <div style={{ marginTop: 10, width: 260, padding: '14px 20px', borderRadius: 12, border: `2px solid ${ui.line}`, fontSize: 40 }}>100</div>
  </div>,
  <div key={3} style={{ width: 760 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 40, fontWeight: 600, color: ui.ink }}>
      Promo code<span style={{ fontWeight: 400, color: ui.muted }}>Cancel</span>
    </div>
    <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 12px 12px 26px', borderRadius: 14, border: `2px solid ${ui.line}`, background: '#fff', fontSize: 40, fontFamily: fonts.mono }}>
      SAVE25<span style={{ fontFamily: fonts.sans, padding: '10px 22px', borderRadius: 10, border: `2px solid ${ui.line}`, fontSize: 32 }}>Apply</span>
    </div>
  </div>,
  <div key={4} style={{ width: 760, fontSize: 40, color: ui.ink }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', color: ui.muted, padding: '14px 0' }}>Course<span>$20.00</span></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 16, color: ui.muted }}>
        Discount<span style={{ padding: '4px 14px', borderRadius: 999, background: ui.chip, color: ui.ink, fontSize: 30, fontWeight: 600 }}>SAVE25 ⊗</span>
      </span>
      <span>−$5.00</span>
    </div>
  </div>,
];
// The last glimpse: the total, before and after.
const TotalSwap: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const t = k(f, at + 10, at + 22);
  return (
    <div style={{ position: 'relative', height: 200, width: 640, fontSize: 180, fontWeight: 600, letterSpacing: '-0.04em', color: ui.ink, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', transform: `translateY(${-t * 200}px)`, opacity: 1 - t }}>$20.00</div>
      <div style={{ position: 'absolute', transform: `translateY(${(1 - t) * 200}px)`, opacity: t }}>$15.00</div>
    </div>
  );
};

export const TeaseGlimpse: React.FC = () => {
  const f = useCurrentFrame();
  const S = glimpse.shots;
  const i = Math.max(0, S.filter((x) => f >= x).length - 1);
  const at = S[i];
  const local = f - at;
  const drift = k(f, at, at + 40, Easing.linear);
  const flash = f >= at && f < at + 3 ? 1 - local / 3 : 0;
  const ended = f >= glimpse.endAt - 6;
  const content = i < SHOTS.length ? SHOTS[i] : <TotalSwap at={at} />;
  // the same frame twice: a blurred copy underneath and a sharp one seen through a soft focus spot
  const layer = (sharp: boolean) => (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: fonts.sans, transform: `translate(${(i % 2 ? -1 : 1) * (30 - 60 * drift)}px, ${12 - 24 * drift}px) scale(${1.75 + 0.08 * drift}) rotate(${i % 2 ? -1.2 : 1.2}deg)`, filter: sharp ? undefined : 'blur(9px)', WebkitMaskImage: sharp ? 'radial-gradient(ellipse 30% 22% at 50% 50%, #000 50%, transparent 100%)' : 'radial-gradient(ellipse 30% 22% at 50% 50%, transparent 45%, #000 100%)' }}>
      {content}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: '#f7f7f8' }}>
      <style>{fontFaceCss}</style>
      {!ended && (
        <>
          {layer(false)}
          {layer(true)}
          <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(247,247,248,0) 55%, rgba(247,247,248,0.85) 100%)' }} />
          <AbsoluteFill style={{ background: '#000', opacity: flash * 0.85 }} />
        </>
      )}
      {f >= glimpse.endAt - 6 && f < glimpse.endAt && <AbsoluteFill style={{ background: '#000' }} />}
      <EndCard line="See what's new." />
      <Audio src={staticFile('audio/teaseglimpse-mix.wav')} />
    </AbsoluteFill>
  );
};

// ---------- 3. The price ----------

// Each digit place slides from its old figure to its new one, the left-most first.
const Slide: React.FC<{ from: string; to: string; t: number; size: number }> = ({ from, to, t, size }) => (
  <span style={{ display: 'inline-flex', height: size * 1.1, overflow: 'hidden', fontVariantNumeric: 'tabular-nums' }}>
    {[...to].map((ch, i) => {
      const old = from[i];
      const p = old === ch ? 1 : Math.min(1, Math.max(0, t * 1.6 - i * 0.06));
      const e = IO(p);
      return (
        <span key={i} style={{ position: 'relative', display: 'inline-block', width: /[0-9]/.test(ch) ? '0.62em' : undefined }}>
          <span style={{ visibility: 'hidden' }}>{ch}</span>
          {old !== ch && <span style={{ position: 'absolute', left: 0, top: 0, transform: `translateY(${-e * size * 1.1}px)`, opacity: 1 - e }}>{old}</span>}
          <span style={{ position: 'absolute', left: 0, top: 0, transform: old !== ch ? `translateY(${(1 - e) * size * 1.1}px)` : undefined, opacity: old !== ch ? e : 1 }}>{ch}</span>
        </span>
      );
    })}
  </span>
);

export const TeasePrice: React.FC = () => {
  const f = useCurrentFrame();
  const t = k(f, price.roll[0], price.roll[1], Easing.linear);
  const out = k(f, price.endAt - 28, price.endAt - 4);
  const settled = f >= price.settle;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #f3f3f3 0%, #e6e6e6 100%)' }}>
      <style>{fontFaceCss}</style>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: fonts.sans, color: '#151515', opacity: 1 - out, transform: `scale(${1 - 0.03 * out})` }}>
        <div style={{ fontSize: 40, color: '#6b6b6b' }}>Total due</div>
        <div style={{ marginTop: 16, fontSize: 150, fontWeight: 600, letterSpacing: '-0.045em' }}>
          ₦<Slide from="70,000.00" to="56,000.00" t={t} size={150} />
        </div>
        <div style={{ marginTop: 70, width: 760, height: 104, borderRadius: 14, background: '#111', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 500, transform: `scale(${1 - 0.03 * Math.sin(k(f, price.settle - 2, price.settle + 8) * Math.PI)})` }}>
          Pay ₦{settled ? '56,000.00' : '70,000.00'}
        </div>
      </AbsoluteFill>
      <EndCard line="Out now." />
      <Audio src={staticFile('audio/teaseprice-mix.wav')} />
    </AbsoluteFill>
  );
};

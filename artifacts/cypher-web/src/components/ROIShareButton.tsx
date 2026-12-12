import { useRef, useState, useCallback } from 'react';
import html2canvas from 'html2canvas';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CoffeeSavingsResult {
  kind: 'coffee';
  annualSaving: number;
  monthlySaving: number;
  currentMonthly: number;
  cypherMonthly: number;
  cupsPerDay: number;
  method: string;
  kgPerMonth: number;
}

export interface MachineLeasingResult {
  kind: 'machine';
  machineId: string;
  machineLabel: string;
  months: number;
  capitalFree: number;
  maintenanceSaved: number;
  totalAdvantage: number;
}

export interface Year1ValueResult {
  kind: 'value';
  planLabel: string;
  planPrice: number;
  kgPerMonth: number;
  crossoverMonth: number | null;
  netAt12: number;
  netAt24: number;
  netAt36: number;
}

export type ROIResult = CoffeeSavingsResult | MachineLeasingResult | Year1ValueResult;

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmt = (n: number) =>
  `AED ${Math.abs(n).toLocaleString('en-AE', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

// ─── Branded Card (rendered off-screen, captured by html2canvas) ──────────────

function CoffeeCard({ result }: { result: CoffeeSavingsResult }) {
  const isPositive = result.annualSaving > 0;
  return (
    <>
      <div style={{ marginBottom: 8, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#00B18F' }}>
        Coffee Savings Calculator
      </div>
      <div style={{ fontSize: 48, fontWeight: 700, color: isPositive ? '#C8A96E' : '#888', lineHeight: 1, marginBottom: 6 }}>
        {isPositive ? '+' : ''}{fmt(result.annualSaving)}
      </div>
      <div style={{ fontSize: 13, color: '#aaa', marginBottom: 24 }}>saved on coffee per year</div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '12px 16px' }}>
          <div style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Monthly saving</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#00B18F' }}>
            {isPositive ? '+' : ''}{fmt(result.monthlySaving)}
          </div>
        </div>
        <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '12px 16px' }}>
          <div style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Cypher beans/mo</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#fff' }}>{fmt(result.cypherMonthly)}</div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: '#555', lineHeight: 1.6 }}>
        {result.cupsPerDay} cups/day · {result.method} vs {result.kgPerMonth} kg/mo Cypher subscription
      </div>
    </>
  );
}

function MachineCard({ result }: { result: MachineLeasingResult }) {
  return (
    <>
      <div style={{ marginBottom: 8, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#00B18F' }}>
        Machine Advantage Calculator
      </div>
      <div style={{ fontSize: 48, fontWeight: 700, color: '#C8A96E', lineHeight: 1, marginBottom: 6 }}>
        {fmt(result.totalAdvantage)}
      </div>
      <div style={{ fontSize: 13, color: '#aaa', marginBottom: 24 }}>total advantage over {result.months} months</div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '12px 16px' }}>
          <div style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Capital kept free</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#C8A96E' }}>{fmt(result.capitalFree)}</div>
        </div>
        <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '12px 16px' }}>
          <div style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Maintenance saved</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#00B18F' }}>{fmt(result.maintenanceSaved)}</div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: '#555', lineHeight: 1.6 }}>
        {result.machineLabel} · {result.months}-month subscription · AED 0/mo machine cost
      </div>
    </>
  );
}

function ValueCard({ result }: { result: Year1ValueResult }) {
  return (
    <>
      <div style={{ marginBottom: 8, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#00B18F' }}>
        Year 1+ Value Timeline
      </div>
      <div style={{ fontSize: 48, fontWeight: 700, color: '#C8A96E', lineHeight: 1, marginBottom: 6 }}>
        {result.netAt36 > 0 ? '+' : ''}{fmt(result.netAt36)}
      </div>
      <div style={{ fontSize: 13, color: '#aaa', marginBottom: 24 }}>net advantage at 36 months</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[
          { label: '12 months', value: result.netAt12 },
          { label: '24 months', value: result.netAt24 },
          { label: '36 months', value: result.netAt36 },
        ].map(({ label, value }) => (
          <div key={label} style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '10px 12px' }}>
            <div style={{ fontSize: 9, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: value > 0 ? '#C8A96E' : '#888' }}>
              {value > 0 ? '+' : ''}{fmt(value)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 11, color: '#555', lineHeight: 1.6 }}>
        {result.planLabel} · {result.kgPerMonth} kg/mo
        {result.crossoverMonth !== null ? ` · Value crossover: month ${result.crossoverMonth}` : ''}
      </div>
    </>
  );
}

function ROICard({ result }: { result: ROIResult }) {
  return (
    <div
      style={{
        width: 560,
        background: 'linear-gradient(135deg, #0D0D0D 0%, #111 100%)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 24,
        padding: '36px 40px',
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow accent */}
      <div style={{
        position: 'absolute',
        top: -60,
        right: -60,
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(0,177,143,0.2) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Logo / brand strip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: '#00B18F',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
        }}>☕</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', letterSpacing: '0.04em' }}>CYPHER</div>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Urban Roastery · ROI Hub</div>
        </div>
      </div>

      {/* Card content */}
      {result.kind === 'coffee' && <CoffeeCard result={result} />}
      {result.kind === 'machine' && <MachineCard result={result} />}
      {result.kind === 'value' && <ValueCard result={result} />}

      {/* Footer */}
      <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 10, color: '#444' }}>bycypher.com</div>
        <div style={{ fontSize: 10, color: '#444' }}>Personalised ROI calculation</div>
      </div>
    </div>
  );
}

// ─── Share Button ─────────────────────────────────────────────────────────────

interface ShareROIButtonProps {
  result: ROIResult;
  className?: string;
}

export default function ShareROIButton({ result, className }: ShareROIButtonProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');

  const handleShare = useCallback(async () => {
    if (!cardRef.current || status === 'generating') return;
    setStatus('generating');
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
        logging: false,
        useCORS: true,
      });

      canvas.toBlob(async (blob) => {
        if (!blob) { setStatus('error'); return; }

        const filename = `cypher-roi-${result.kind}-${Date.now()}.png`;

        // Try Web Share API first (mobile / modern desktop)
        if (navigator.canShare && navigator.canShare({ files: [new File([blob], filename, { type: 'image/png' })] })) {
          try {
            await navigator.share({
              title: 'My Cypher ROI Summary',
              text: 'Check out my personalised coffee savings with Cypher Urban Roastery!',
              files: [new File([blob], filename, { type: 'image/png' })],
            });
            setStatus('done');
            setTimeout(() => setStatus('idle'), 2000);
            return;
          } catch {
            // User cancelled or share failed — fall through to download
          }
        }

        // Fallback: download
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        setStatus('done');
        setTimeout(() => setStatus('idle'), 2000);
      }, 'image/png');
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 2000);
    }
  }, [result, status]);

  const label =
    status === 'generating' ? 'Generating…' :
    status === 'done' ? '✓ Saved!' :
    status === 'error' ? 'Try again' :
    '↓ Download summary';

  const canShare = typeof navigator !== 'undefined' && 'share' in navigator;
  const buttonLabel = canShare && status === 'idle' ? '↑ Share my results' : label;

  return (
    <>
      {/* Off-screen card rendered for html2canvas */}
      <div
        style={{
          position: 'fixed',
          left: -9999,
          top: -9999,
          opacity: 0,
          pointerEvents: 'none',
          zIndex: -1,
        }}
        aria-hidden="true"
      >
        <div ref={cardRef}>
          <ROICard result={result} />
        </div>
      </div>

      <button
        onClick={handleShare}
        disabled={status === 'generating'}
        className={
          className ??
          'inline-flex items-center gap-2 font-space text-[12px] font-bold tracking-[.06em] uppercase px-6 py-3 rounded-xl border border-[#231712]/30 text-[#231712] hover:bg-[#231712]/[0.06] hover:border-[#231712] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
        }
      >
        {status === 'generating' ? (
          <span
            style={{
              display: 'inline-block',
              width: 12,
              height: 12,
              border: '2px solid currentColor',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.7s linear infinite',
            }}
          />
        ) : null}
        {buttonLabel}
      </button>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );
}

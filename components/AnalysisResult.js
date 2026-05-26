'use client'

const VERDICT_CONFIG = {
  yes: { icon: '✅', label: 'Recommendation: Run It', color: '#4fffb0', bgColor: 'rgba(79,255,176,0.05)', borderColor: 'rgba(79,255,176,0.4)' },
  no: { icon: '🚫', label: 'Recommendation: Do Not Run', color: '#ff5f6d', bgColor: 'rgba(255,95,109,0.05)', borderColor: 'rgba(255,95,109,0.4)' },
  caution: { icon: '⚠️', label: 'Proceed with Caution', color: '#ffb84f', bgColor: 'rgba(255,184,79,0.05)', borderColor: 'rgba(255,184,79,0.4)' },
}

export default function AnalysisResult({ result }) {
  if (!result) return null
  const vc = VERDICT_CONFIG[result.verdict] || VERDICT_CONFIG.caution
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, padding: '40px 48px', animation: 'fadeUp 0.5s ease' }}>

      {/* Header */}
      {/* Header */}
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div>
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#6b7491', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 8 }}>
          Promotion Analysis
        </p>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 600, color: '#e8ecf5', letterSpacing: '-0.5px' }}>
          {result.product_name}
        </h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
        {/* Timestamp */}
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: '#6b7491', background: '#13161d', padding: '6px 12px', borderRadius: 8, border: '1px solid #252a38' }}>
          {now}
        </span>

        {/* Copy JSON button */}
        <button
          onClick={() => {
            navigator.clipboard.writeText(JSON.stringify(result, null, 2))
            alert('Analysis JSON copied to clipboard!')
          }}
          style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#6b7491',
            background: '#13161d', padding: '6px 12px', borderRadius: 8,
            border: '1px solid #252a38', cursor: 'pointer', letterSpacing: '0.5px'
          }}>
          📋 Copy JSON
        </button>
      </div>
    </div>

      {/* Verdict Card — BIG and bold */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', gap: 24, padding: '28px 32px',
        borderRadius: 20, background: vc.bgColor, border: `1px solid ${vc.borderColor}`,
        boxShadow: `0 0 40px ${vc.borderColor}40`
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 16, background: `${vc.bgColor}`,
          border: `1px solid ${vc.borderColor}`, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 30, flexShrink: 0
        }}>
          {vc.icon}
        </div>
        <div style={{ flex: 1 }}>
          <span style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 600,
            color: vc.color, letterSpacing: '2px', textTransform: 'uppercase',
            display: 'block', marginBottom: 10
          }}>
            {vc.label}
          </span>
          <p style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 600, color: '#e8ecf5', lineHeight: 1.3, marginBottom: 12 }}>
            {result.verdict_headline}
          </p>
          <p style={{ fontSize: 15, color: '#9aa0b8', lineHeight: 1.8 }}>
            {result.ai_recommendation}
          </p>
        </div>
      </div>

      {/* KPI Grid — bigger numbers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <KPICard label="NET PROFIT" value={formatProfit(result.net_profit)} sub={`${result.duration_days || 7} day window`} color={result.net_profit >= 0 ? '#4fffb0' : '#ff5f6d'} />
        <KPICard label="UNIT LIFT" value={`+${result.unit_lift}%`} sub={`+${result.incremental_units} units`} color="#5b8fff" />
        <KPICard label="CANNIBALIZATION" value={`${result.cannibalization_rate}%`} sub={`${result.cannibalized_units} units shifted`} color={result.cannibalization_rate >= 25 ? '#ff5f6d' : '#ffb84f'} />
        <KPICard label="PROMO ROI" value={`${result.roi}%`} sub={`$${Math.abs(result.discount_cost || 0).toFixed(0)} discount spend`} color={result.roi >= 30 ? '#4fffb0' : result.roi >= 0 ? '#ffb84f' : '#ff5f6d'} />
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Volume Impact */}
        <div style={{ background: '#13161d', border: '1px solid #252a38', borderRadius: 16, padding: 24 }}>
          <CardTitle dot="#4fffb0">Volume Impact</CardTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20 }}>
            <BarRow label="Baseline Units" value={result.base_units_total || 0} max={result.promo_units || 1} color="#5b8fff" />
            <BarRow label="Promo Units" value={result.promo_units || 0} max={result.promo_units || 1} color="#4fffb0" />
            <BarRow label="True Incremental" value={Math.max(0, (result.incremental_units || 0) - (result.cannibalized_units || 0))} max={result.promo_units || 1} color="#ffb84f" />
            <BarRow label="Cannibalized" value={result.cannibalized_units || 0} max={result.promo_units || 1} color="#ff5f6d" />
          </div>
        </div>

        {/* Profit Waterfall */}
        <div style={{ background: '#13161d', border: '1px solid #252a38', borderRadius: 16, padding: 24 }}>
          <CardTitle dot="#4fffb0">Profit Waterfall</CardTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20 }}>
            <WaterfallRow label="Incremental Revenue" value={`+$${Math.abs(result.incremental_rev || 0).toFixed(0)}`} color="#4fffb0" width={90} />
            <WaterfallRow label="Discount Cost" value={`-$${Math.abs(result.discount_cost || 0).toFixed(0)}`} color="#ff5f6d" width={60} />
            <WaterfallRow label="Cannibalization Loss" value={`-$${Math.abs(result.cannibalization_loss || 0).toFixed(0)}`} color="#ffb84f" width={30} />
            <WaterfallRow label="Net Profit" value={formatProfit(result.net_profit)} color={result.net_profit >= 0 ? '#4fffb0' : '#ff5f6d'} width={Math.min(95, Math.max(10, Math.abs(result.roi || 0) * 0.8))} bold />
          </div>
        </div>
      </div>

      {/* Risk Factors */}
      {result.risks && result.risks.length > 0 && (
        <div style={{ background: '#13161d', border: '1px solid #252a38', borderRadius: 16, padding: 24 }}>
          <CardTitle dot="#ffb84f">Risk Factors</CardTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
            {result.risks.map((risk, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 16px',
                borderRadius: 10, background: '#1a1e28', border: '1px solid #252a38'
              }}>
                <span style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 10, fontWeight: 700,
                  padding: '3px 8px', borderRadius: 4, textTransform: 'uppercase',
                  flexShrink: 0, marginTop: 2, letterSpacing: '0.5px',
                  background: risk.severity === 'high' ? 'rgba(255,95,109,0.15)' : risk.severity === 'medium' ? 'rgba(255,184,79,0.15)' : 'rgba(79,255,176,0.1)',
                  color: risk.severity === 'high' ? '#ff5f6d' : risk.severity === 'medium' ? '#ffb84f' : '#4fffb0'
                }}>
                  {risk.severity}
                </span>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#e8ecf5', marginBottom: 4 }}>{risk.title}</p>
                  <p style={{ fontSize: 13, color: '#6b7491', lineHeight: 1.7 }}>{risk.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alternatives */}
      {result.alternatives && result.alternatives.length > 0 && (
        <div>
          <CardTitle dot="#9b6dff">Alternative Scenarios</CardTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginTop: 16 }}>
            {result.alternatives.map((alt, i) => (
              <div key={i} style={{
                padding: '20px 24px', borderRadius: 14, cursor: 'pointer',
                background: 'linear-gradient(135deg, rgba(155,109,255,0.05), rgba(91,143,255,0.05))',
                border: '1px solid rgba(155,109,255,0.2)',
                transition: 'all 0.2s'
              }}>
                <div style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 700, color: '#9b6dff', marginBottom: 8 }}>
                  {alt.discount}% off
                </div>
                <p style={{ fontSize: 13, color: '#6b7491', lineHeight: 1.7 }}>{alt.rationale}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confidence */}
      {result.confidence && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 8, borderTop: '1px solid #252a38' }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: '#6b7491' }}>AI CONFIDENCE</span>
          <span style={{
            fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 600,
            padding: '3px 10px', borderRadius: 6,
            background: result.confidence === 'high' ? 'rgba(79,255,176,0.1)' : result.confidence === 'medium' ? 'rgba(255,184,79,0.1)' : 'rgba(255,95,109,0.1)',
            color: result.confidence === 'high' ? '#4fffb0' : result.confidence === 'medium' ? '#ffb84f' : '#ff5f6d',
            border: `1px solid ${result.confidence === 'high' ? 'rgba(79,255,176,0.2)' : result.confidence === 'medium' ? 'rgba(255,184,79,0.2)' : 'rgba(255,95,109,0.2)'}`
          }}>
            {result.confidence?.toUpperCase()}
          </span>
        </div>
      )}
    </div>
  )
}

function KPICard({ label, value, sub, color }) {
  return (
    <div style={{ background: '#13161d', border: '1px solid #252a38', borderRadius: 16, padding: '20px 24px' }}>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#6b7491', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 12 }}>{label}</div>
      <div style={{ fontFamily: "'Fraunces', serif", fontSize: 34, fontWeight: 700, color, lineHeight: 1, marginBottom: 6 }}>{value}</div>
      <div style={{ fontSize: 12, color: '#6b7491' }}>{sub}</div>
    </div>
  )
}

function CardTitle({ children, dot }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 600, color: '#6b7491', letterSpacing: '1px', textTransform: 'uppercase' }}>
      <div style={{ width: 7, height: 7, borderRadius: '50%', background: dot, boxShadow: `0 0 8px ${dot}` }} />
      {children}
    </div>
  )
}

function BarRow({ label, value, max, color }) {
  const pct = max > 0 ? Math.min(100, (Math.abs(value) / max) * 100) : 0
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
        <span style={{ color: '#9aa0b8' }}>{label}</span>
        <span style={{ fontFamily: "'DM Mono', monospace", color: '#6b7491', fontSize: 12 }}>{Math.abs(value)}</span>
      </div>
      <div style={{ height: 8, borderRadius: 4, background: '#1a1e28' }}>
        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 4, background: color, transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)', boxShadow: `0 0 8px ${color}60` }} />
      </div>
    </div>
  )
}

function WaterfallRow({ label, value, color, width, bold }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13 }}>
      <div style={{ flex: '0 0 140px', color: bold ? '#e8ecf5' : '#9aa0b8', fontWeight: bold ? 600 : 400 }}>{label}</div>
      <div style={{ flex: 1, height: 8, borderRadius: 4, background: '#1a1e28' }}>
        <div style={{ width: `${width}%`, height: '100%', borderRadius: 4, background: color, transition: 'width 0.8s cubic-bezier(0.16,1,0.3,1)', boxShadow: `0 0 8px ${color}60` }} />
      </div>
      <div style={{ width: 70, textAlign: 'right', fontFamily: "'DM Mono', monospace", fontSize: 13, color, fontWeight: bold ? 700 : 400 }}>{value}</div>
    </div>
  )
}

function formatProfit(value) {
  const num = parseFloat(value)
  const abs = Math.abs(num)
  const formatted = abs >= 1000 ? `$${(abs / 1000).toFixed(1)}k` : `$${abs.toFixed(0)}`
  return `${num >= 0 ? '+' : '-'}${formatted}`
}
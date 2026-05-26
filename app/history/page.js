'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import Link from 'next/link'

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => { fetchHistory() }, [])

  async function fetchHistory() {
    try {
      setLoading(true)
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/history?limit=20&offset=0`)
      setAnalyses(response.data)
    } catch (err) {
      setError('Failed to load history. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 40px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 40 }}>
        <div>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#6b7491', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 8 }}>
            Promotion Intelligence
          </p>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 300, color: '#e8ecf5', letterSpacing: '-0.5px' }}>
            Promotion <em style={{ color: '#4fffb0', fontStyle: 'italic' }}>History</em>
          </h1>
          <p style={{ fontSize: 14, color: '#6b7491', marginTop: 8 }}>
            Every analysis your team has run — saved and searchable.
          </p>
        </div>
        <Link href="/" style={{
          padding: '12px 20px', borderRadius: 10, fontSize: 14,
          fontWeight: 600, textDecoration: 'none', background: '#4fffb0',
          color: '#0b0d11', fontFamily: "'DM Sans', sans-serif"
        }}>
          + New Analysis
        </Link>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 80 }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: '#6b7491' }}>
            Loading history...
          </span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{
          padding: '14px 18px', borderRadius: 10, fontSize: 14,
          background: 'rgba(255,95,109,0.1)', border: '1px solid rgba(255,95,109,0.3)',
          color: '#ff5f6d'
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && analyses.length === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 80, gap: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 48 }}>🕐</div>
          <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 300, color: '#e8ecf5' }}>No analyses yet</h3>
          <p style={{ fontSize: 14, color: '#6b7491' }}>Run your first promotion analysis to see it appear here.</p>
          <Link href="/" style={{ marginTop: 8, padding: '12px 20px', borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: 'none', background: '#4fffb0', color: '#0b0d11' }}>
            Run First Analysis
          </Link>
        </div>
      )}

      {/* Content */}
      {!loading && analyses.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 8 }}>
            {[
              { label: 'TOTAL ANALYSES', value: analyses.length, color: '#5b8fff' },
              { label: 'RECOMMENDED', value: analyses.filter(a => a.verdict === 'yes').length, color: '#4fffb0' },
              { label: 'NOT RECOMMENDED', value: analyses.filter(a => a.verdict === 'no').length, color: '#ff5f6d' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#13161d', border: '1px solid #252a38', borderRadius: 16, padding: '20px 24px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#6b7491', letterSpacing: '1px', marginTop: 8 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {analyses.map((analysis, i) => {
              const verdictColor = { yes: '#4fffb0', no: '#ff5f6d', caution: '#ffb84f' }[analysis.verdict] || '#6b7491'
              const verdictLabel = { yes: 'Run It', no: 'Do Not Run', caution: 'Caution' }[analysis.verdict] || 'Unknown'
              const profit = parseFloat(analysis.net_profit)
              const profitFormatted = `${profit >= 0 ? '+' : '-'}$${Math.abs(profit).toFixed(0)}`
              const date = new Date(analysis.created_at).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
              })
              const industryIcon = { beverage: '🥤', grocery: '🛒', snacks: '🍿', dairy: '🧀', bakery: '🥖' }[analysis.industry] || '🥜'

              return (
                <div key={analysis.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '16px 20px', borderRadius: 14, background: '#13161d',
                  border: '1px solid #252a38', animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
                  transition: 'border-color 0.15s'
                }}>
                  {/* Left */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12, background: '#1a1e28',
                      border: '1px solid #252a38', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 20, flexShrink: 0
                    }}>
                      {industryIcon}
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 500, color: '#e8ecf5', marginBottom: 4 }}>
                        {analysis.product_name}
                      </div>
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#6b7491' }}>
                        {analysis.discount}% off · {date}
                      </div>
                    </div>
                  </div>

                  {/* Right */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 600, color: profit >= 0 ? '#4fffb0' : '#ff5f6d' }}>
                        {profitFormatted}
                      </div>
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#6b7491' }}>net profit</div>
                    </div>
                    <div style={{
                      padding: '6px 14px', borderRadius: 20,
                      fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 600,
                      background: `${verdictColor}15`, color: verdictColor,
                      border: `1px solid ${verdictColor}40`
                    }}>
                      {verdictLabel}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

export default function SimilarPromos({ payload, currentId }) {
  const [similar, setSimilar] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (payload) fetchSimilar()
  }, [payload])

  async function fetchSimilar() {
    setLoading(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/similar`,
        payload
      )
      // Filter out current analysis from results
      const filtered = response.data.filter(s => s.id !== currentId)
      setSimilar(filtered)
    } catch (err) {
      // Silently fail — similar promos is a nice-to-have
      setSimilar([])
    } finally {
      setLoading(false)
    }
  }

  // Don't show anything if no similar promos found
  if (!loading && similar.length === 0) return null

  return (
    <div style={{ padding: '0 32px 40px 32px' }}>

      {/* Divider */}
      <div style={{ height: 1, background: '#252a38', marginBottom: 28 }} />

      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#5b8fff', boxShadow: '0 0 8px #5b8fff' }} />
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 600, color: '#6b7491', letterSpacing: '1px', textTransform: 'uppercase' }}>
          Similar Past Promotions
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#6b7491', background: '#13161d', border: '1px solid #252a38', padding: '2px 8px', borderRadius: 4 }}>
          Vector Search
        </span>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: '#6b7491' }}>
          Searching similar promotions...
        </div>
      )}

      {/* Similar Promos List */}
      {!loading && similar.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {similar.map((item, i) => {
            const verdictColor = { yes: '#4fffb0', no: '#ff5f6d', caution: '#ffb84f' }[item.verdict] || '#6b7491'
            const verdictLabel = { yes: 'Run It', no: 'Do Not Run', caution: 'Caution' }[item.verdict] || 'Unknown'
            const profit = parseFloat(item.net_profit)
            const similarityPct = Math.round(item.similarity_score * 100)

            return (
              <div key={item.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 18px', borderRadius: 12,
                background: '#13161d', border: '1px solid #252a38',
                animation: `fadeUp 0.3s ease ${i * 0.08}s both`
              }}>

                {/* Left — product + similarity */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>

                  {/* Similarity score ring */}
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                    background: `conic-gradient(#5b8fff ${similarityPct * 3.6}deg, #1a1e28 0deg)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    position: 'relative'
                  }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%',
                      background: '#13161d', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontFamily: "'DM Mono', monospace",
                      fontSize: 10, fontWeight: 600, color: '#5b8fff'
                    }}>
                      {similarityPct}%
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: '#e8ecf5', marginBottom: 3 }}>
                      {item.product_name}
                    </div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#6b7491' }}>
                      {item.discount}% off · {item.industry}
                    </div>
                  </div>
                </div>

                {/* Right — profit + verdict */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontFamily: "'Fraunces', serif", fontSize: 18, fontWeight: 600,
                      color: profit >= 0 ? '#4fffb0' : '#ff5f6d'
                    }}>
                      {profit >= 0 ? '+' : '-'}${Math.abs(profit).toFixed(0)}
                    </div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#6b7491' }}>
                      net profit
                    </div>
                  </div>
                  <div style={{
                    padding: '5px 12px', borderRadius: 20,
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

          <p style={{ fontSize: 12, color: '#6b7491', marginTop: 4, fontStyle: 'italic' }}>
            Matched using semantic vector similarity across {similar.length} historical promotion{similar.length > 1 ? 's' : ''}.
          </p>
        </div>
      )}
    </div>
  )
}
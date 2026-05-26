'use client'
import { useState } from 'react'
import PromotionForm from '@/components/PromotionForm'
import AnalysisResult from '@/components/AnalysisResult'
import SimilarPromos from '@/components/SimilarPromos'
import PromotionChat from '@/components/PromotionChat'

export default function HomePage() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [lastPayload, setLastPayload] = useState(null)

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 65px)' }}>

      {/* Left Panel */}
      <div style={{ width: 380, flexShrink: 0, borderRight: '1px solid #252a38', overflowY: 'auto' }}>
        <PromotionForm
          onResult={setResult}
          onLoading={setLoading}
          onPayload={setLastPayload}
        />
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* Loading */}
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 24, padding: 64 }}>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 40 }}>
              {[0,1,2,3,4].map(i => (
                <div key={i} style={{
                  width: 6, borderRadius: 3, background: '#4fffb0',
                  animation: `barPulse 1s ease-in-out infinite`,
                  animationDelay: `${i * 0.1}s`, height: 10
                }} />
              ))}
            </div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 20, color: '#6b7491', fontWeight: 300 }}>
              Modeling your promotion…
            </div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: '#6b7491', textAlign: 'center', lineHeight: 2 }}>
              Estimating price elasticity...<br/>
              Calculating cannibalization risk...<br/>
              Projecting incremental margin...
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !result && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 16, padding: 64, textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>📊</div>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 300, color: '#e8ecf5' }}>
              Your analysis will appear here
            </h3>
            <p style={{ fontSize: 13, color: '#6b7491', lineHeight: 1.7, maxWidth: 280 }}>
              Fill in your promotion details on the left and click "Analyze Promotion" to get your AI-powered recommendation.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 24, width: '100%', maxWidth: 480 }}>
              {[
                { icon: '🧠', title: 'AI Powered', desc: 'Llama 3.3 70B via Groq' },
                { icon: '🔍', title: 'Vector Search', desc: 'Finds similar past promos' },
                { icon: '💾', title: 'Auto Saved', desc: 'Every analysis persisted' },
              ].map((f, i) => (
                <div key={i} style={{ padding: 16, borderRadius: 12, background: '#13161d', border: '1px solid #252a38', textAlign: 'center' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{f.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#e8ecf5', marginBottom: 4 }}>{f.title}</div>
                  <div style={{ fontSize: 11, color: '#6b7491' }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {!loading && result && (
          <>
            <AnalysisResult result={result} />
            <SimilarPromos payload={lastPayload} currentId={result.id} />
            <PromotionChat result={result} payload={lastPayload} />
          </>
        )}
      </div>
    </div>
  )
}
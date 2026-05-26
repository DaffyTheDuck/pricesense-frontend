import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'PriceSense AI — Promotion Intelligence',
  description: 'AI-powered promotion decisions for retailers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,300&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ background: '#0b0d11', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

        {/* Background grid */}
        <div style={{
          position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
          backgroundImage: `linear-gradient(#252a38 1px, transparent 1px), linear-gradient(90deg, #252a38 1px, transparent 1px)`,
          backgroundSize: '48px 48px', opacity: 0.35
        }} />

        {/* Green glow */}
        <div style={{
          position: 'fixed', top: '-200px', left: '50%',
          transform: 'translateX(-50%)', width: '900px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(79,255,176,0.07) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 0
        }} />

        {/* Header */}
        <header style={{
          position: 'sticky', top: 0, zIndex: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 40px',
          borderBottom: '1px solid #252a38',
          background: 'rgba(11,13,17,0.9)',
          backdropFilter: 'blur(16px)'
        }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            <div style={{
              width: 36, height: 36, background: '#4fffb0',
              borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(79,255,176,0.3)'
            }}>
              <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="10" width="3" height="6" rx="1" fill="#0b0d11"/>
                <rect x="7" y="7" width="3" height="9" rx="1" fill="#0b0d11"/>
                <rect x="12" y="3" width="3" height="13" rx="1" fill="#0b0d11"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 600, color: '#e8ecf5', letterSpacing: '-0.3px' }}>
              Price<span style={{ color: '#4fffb0' }}>Sense</span> AI
            </span>
          </Link>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <Link href="/" style={{ color: '#6b7491', textDecoration: 'none', fontSize: 15, fontWeight: 500, transition: 'color 0.15s' }}>Analyze</Link>
            <Link href="/history" style={{ color: '#6b7491', textDecoration: 'none', fontSize: 15, fontWeight: 500 }}>History</Link>
            <span style={{
              fontFamily: "'DM Mono', monospace", fontSize: 11,
              padding: '4px 12px', borderRadius: 20,
              background: 'rgba(79,255,176,0.1)',
              border: '1px solid rgba(79,255,176,0.3)',
              color: '#4fffb0', letterSpacing: '1px'
            }}>BETA</span>
          </nav>
        </header>

        <main style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </main>
      </body>
    </html>
  )
}
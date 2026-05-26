'use client'

import { useState } from 'react'
import axios from 'axios'

const INDUSTRIES = [
  { id: 'specialty_food', label: '🥜 Specialty Food' },
  { id: 'grocery', label: '🛒 Grocery' },
  { id: 'beverage', label: '🥤 Beverage' },
  { id: 'snacks', label: '🍿 Snacks' },
  { id: 'dairy', label: '🧀 Dairy' },
  { id: 'bakery', label: '🥖 Bakery' },
]

const CATEGORIES = {
  specialty_food: ['nuts', 'dried_fruit', 'seeds', 'trail_mix'],
  grocery: ['produce', 'frozen', 'canned', 'condiments'],
  beverage: ['beverages', 'juice', 'coffee', 'tea'],
  snacks: ['snacks', 'chips', 'crackers', 'popcorn'],
  dairy: ['dairy', 'cheese', 'yogurt', 'butter'],
  bakery: ['bakery', 'bread', 'pastry', 'cookies'],
}

const PROMO_TYPES = [
  { id: 'price_cut', label: 'Straight Price Cut' },
  { id: 'bogo', label: 'Buy One Get One' },
  { id: 'bundle', label: 'Bundle Deal' },
  { id: 'loyalty', label: 'Loyalty Members Only' },
  { id: 'tpr', label: 'Temporary Price Reduction' },
]

const S = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 24, padding: 24, height: '100%', overflowY: 'auto' },
  sectionLabel: {
    fontFamily: 'DM Mono, monospace', fontSize: 10, fontWeight: 600,
    letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b7491',
    paddingBottom: 8, borderBottom: '1px solid #252a38', display: 'block'
  },
  section: { display: 'flex', flexDirection: 'column', gap: 12 },
  field: { display: 'flex', flexDirection: 'column', gap: 5 },
  label: { fontSize: 12, color: '#6b7491', fontWeight: 500 },
  input: {
    background: '#13161d', border: '1px solid #2e3447', borderRadius: 8,
    color: '#e8ecf5', fontFamily: 'DM Sans, sans-serif', fontSize: 13,
    padding: '9px 12px', width: '100%', outline: 'none'
  },
  select: {
    background: '#13161d', border: '1px solid #2e3447', borderRadius: 8,
    color: '#e8ecf5', fontFamily: 'DM Sans, sans-serif', fontSize: 13,
    padding: '9px 12px', width: '100%', outline: 'none'
  },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  pillWrap: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  btn: {
    background: '#4fffb0', color: '#0b0d11', border: 'none',
    borderRadius: 10, padding: '13px 20px', fontFamily: 'DM Sans, sans-serif',
    fontSize: 14, fontWeight: 600, cursor: 'pointer', width: '100%',
    transition: 'all 0.2s'
  },
  btnDisabled: {
    background: 'rgba(79,255,176,0.5)', color: '#0b0d11', border: 'none',
    borderRadius: 10, padding: '13px 20px', fontFamily: 'DM Sans, sans-serif',
    fontSize: 14, fontWeight: 600, cursor: 'not-allowed', width: '100%'
  },
  error: {
    background: 'rgba(255,95,109,0.1)', border: '1px solid rgba(255,95,109,0.3)',
    color: '#ff5f6d', borderRadius: 8, padding: '10px 14px', fontSize: 13
  }
}

export default function PromotionForm({ onResult, onLoading, onPayload }) {
  const [industry, setIndustry] = useState('specialty_food')
  const [productName, setProductName] = useState('Salted Pistachios 16oz')
  const [category, setCategory] = useState('nuts')
  const [basePrice, setBasePrice] = useState(12.99)
  const [baseUnits, setBaseUnits] = useState(500)
  const [margin, setMargin] = useState(35)
  const [discount, setDiscount] = useState(25)
  const [durationDays, setDurationDays] = useState(7)
  const [promoType, setPromoType] = useState('price_cut')
  const [competingSkus, setCompetingSkus] = useState('Roasted Almonds 16oz, Mixed Nuts 12oz')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function handleIndustryChange(id) {
    setIndustry(id)
    setCategory(CATEGORIES[id][0])
  }

  async function handleSubmit() {
    setLoading(true); setError(null); onLoading(true)
    const payload = {
      product_name: productName, industry, category,
      base_price: parseFloat(basePrice),
      base_units: parseInt(baseUnits),
      margin: parseFloat(margin),
      discount: parseInt(discount),
      duration_days: durationDays,
      promo_type: promoType,
      competing_skus: competingSkus.split(',').map(s => s.trim()).filter(s => s.length > 0)
    }

    onPayload(payload)
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/analyze`, payload)
      onResult(response.data)
    } catch (err) {
      const message = err.response?.data?.detail || 'Analysis failed. Is the backend running?'
      setError(message); onResult(null)
    } finally {
      setLoading(false); onLoading(false)
    }
  }

  return (
    <div style={S.wrap}>

      {/* Title */}
      <div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontWeight: 300, color: '#e8ecf5', lineHeight: 1.3 }}>
          Should you run <em style={{ color: '#4fffb0', fontStyle: 'italic' }}>this</em> promotion?
        </h1>
        <p style={{ fontSize: 13, color: '#6b7491', marginTop: 8, lineHeight: 1.6 }}>
          Enter your promotion details and get an AI-powered recommendation instantly.
        </p>
      </div>

      {/* Industry */}
      <div style={S.section}>
        <span style={S.sectionLabel}>Industry</span>
        <div style={S.pillWrap}>
          {INDUSTRIES.map(ind => (
            <button key={ind.id} onClick={() => handleIndustryChange(ind.id)}
              style={{
                padding: '5px 12px', borderRadius: 20, fontSize: 12, cursor: 'pointer',
                background: industry === ind.id ? 'rgba(79,255,176,0.1)' : '#13161d',
                border: `1px solid ${industry === ind.id ? '#4fffb0' : '#2e3447'}`,
                color: industry === ind.id ? '#4fffb0' : '#6b7491',
                fontWeight: industry === ind.id ? 600 : 400,
                transition: 'all 0.15s'
              }}>
              {ind.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product */}
      <div style={S.section}>
        <span style={S.sectionLabel}>Product</span>

        <div style={S.field}>
          <label style={S.label}>Product Name</label>
          <input style={S.input} value={productName}
            onChange={e => setProductName(e.target.value)}
            placeholder="e.g. Salted Pistachios 16oz" />
        </div>

        <div style={S.field}>
          <label style={S.label}>Category</label>
          <select style={S.select} value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES[industry].map(cat => (
              <option key={cat} value={cat}>
                {cat.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </option>
            ))}
          </select>
        </div>

        <div style={S.row2}>
          <div style={S.field}>
            <label style={S.label}>Base Price ($)</label>
            <input style={S.input} type="number" value={basePrice}
              onChange={e => setBasePrice(e.target.value)} placeholder="12.99" step="0.01" min="0" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Weekly Units</label>
            <input style={S.input} type="number" value={baseUnits}
              onChange={e => setBaseUnits(e.target.value)} placeholder="500" min="1" />
          </div>
        </div>

        <div style={S.field}>
          <label style={S.label}>Gross Margin (%)</label>
          <input style={S.input} type="number" value={margin}
            onChange={e => setMargin(e.target.value)} placeholder="35" min="1" max="99" />
        </div>
      </div>

      {/* Promotion */}
      <div style={S.section}>
        <span style={S.sectionLabel}>Promotion</span>

        {/* Discount Slider */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={S.label}>Discount Rate</label>
            <span style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 600, color: '#4fffb0', lineHeight: 1 }}>
              {discount}%
            </span>
          </div>
          <input type="range" min="5" max="50" value={discount}
            onChange={e => setDiscount(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: '#4fffb0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6b7491' }}>
            <span>5%</span><span>50%</span>
          </div>
        </div>

        {/* Duration */}
        <div style={S.field}>
          <label style={S.label}>Promotion Duration</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              style={{ ...S.input, width: 70, textAlign: 'center' }}
              type="number" value={durationDays} min={1} max={90}
              onChange={e => setDurationDays(parseInt(e.target.value) || 7)}
            />
            <span style={{ color: '#6b7491', fontSize: 13 }}>days</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {[3, 7, 14, 30].map(d => (
                <button key={d} onClick={() => setDurationDays(d)}
                  style={{
                    padding: '5px 10px', borderRadius: 6, fontSize: 12,
                    cursor: 'pointer', transition: 'all 0.15s',
                    background: durationDays === d ? 'rgba(79,255,176,0.1)' : '#13161d',
                    border: `1px solid ${durationDays === d ? '#4fffb0' : '#2e3447'}`,
                    color: durationDays === d ? '#4fffb0' : '#6b7491',
                    fontFamily: "'DM Sans', sans-serif"
                  }}>
                  {d}d
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={S.field}>
          <label style={S.label}>Promotion Type</label>
          <select style={S.select} value={promoType} onChange={e => setPromoType(e.target.value)}>
            {PROMO_TYPES.map(pt => (
              <option key={pt.id} value={pt.id}>{pt.label}</option>
            ))}
          </select>
        </div>

        <div style={S.field}>
          <label style={S.label}>Competing SKUs (comma separated)</label>
          <input style={S.input} value={competingSkus}
            onChange={e => setCompetingSkus(e.target.value)}
            placeholder="e.g. Roasted Almonds 16oz, Mixed Nuts 12oz" />
        </div>
      </div>

      {/* Error */}
      {error && <div style={S.error}>⚠️ {error}</div>}

      {/* Button */}
      <button onClick={handleSubmit} disabled={loading}
        style={loading ? S.btnDisabled : S.btn}>
        {loading ? '⏳ Analyzing...' : '⚡ Analyze Promotion'}
      </button>
    </div>
  )
}
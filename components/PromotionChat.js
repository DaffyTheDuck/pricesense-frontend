'use client'

import { useState, useEffect, useRef } from 'react'
import axios from 'axios'

const SUGGESTED_QUESTIONS = [
    "What if I run it for 3 days instead?",
    "What if my margin was 50%?",
    "Why is cannibalization so high?",
    "What's the best discount for maximum profit?",
    "What if I remove competing SKUs?",
]

export default function PromotionChat({ result, payload }) {
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const bottomRef = useRef(null)

    // Scroll to bottom when new message arrives
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    useEffect(() => {
        if (result?.id) loadHistory()
    }, [result?.id])

    async function loadHistory() {
        try {
            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_API_URL}/api/chat/${result.id}`
            )
            if (response.data.messages.length > 0) {
                setMessages(response.data.messages.map(m => ({
                    role: m.role,
                    content: m.content
                })))
            }
        } catch (err) {
            // Silently fail — no history yet
        }
    }

    async function sendMessage(text) {
        const question = text || input.trim()
        if (!question) return

        // Add user message
        const userMsg = { role: 'user', content: question }
        const newMessages = [...messages, userMsg]
        setMessages(newMessages)
        setInput('')
        setLoading(true)

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/api/chat`,
                {
                    messages: newMessages,
                    analysis: result,
                    promotion: payload,
                    analysis_id: result?.id || null
                }
            )
            setMessages([...newMessages, {
                role: 'assistant',
                content: response.data.reply
            }])
        } catch (err) {
            setMessages([...newMessages, {
                role: 'assistant',
                content: 'Sorry, something went wrong. Please try again.'
            }])
        } finally {
            setLoading(false)
        }
    }

    function handleKey(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            sendMessage()
        }
    }

    return (
        <div style={{
            margin: '0 32px 40px 32px',
            border: '1px solid #252a38',
            borderRadius: 16,
            overflow: 'hidden',
            background: '#13161d'
        }}>

            {/* Chat Header */}
            <div style={{
                padding: '16px 20px',
                borderBottom: '1px solid #252a38',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: '#1a1e28'
            }}>
                <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: '#4fffb0',
                    boxShadow: '0 0 8px #4fffb0'
                }} />
                <span style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 11, fontWeight: 600,
                    color: '#6b7491', letterSpacing: '1px',
                    textTransform: 'uppercase'
                }}>
                    Ask a Follow-up Question
                </span>
                <span style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10, color: '#4fffb0',
                    background: 'rgba(79,255,176,0.1)',
                    border: '1px solid rgba(79,255,176,0.2)',
                    padding: '2px 8px', borderRadius: 4
                }}>
                    AI
                </span>
            </div>

            {/* Suggested Questions — shown only before first message */}
            {messages.length === 0 && (
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #252a38' }}>
                    <p style={{
                        fontSize: 12, color: '#6b7491',
                        marginBottom: 10, fontFamily: "'DM Mono', monospace"
                    }}>
                        Try asking:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {SUGGESTED_QUESTIONS.map((q, i) => (
                            <button key={i} onClick={() => sendMessage(q)}
                                style={{
                                    padding: '6px 12px', borderRadius: 20,
                                    fontSize: 12, cursor: 'pointer',
                                    background: '#13161d',
                                    border: '1px solid #2e3447',
                                    color: '#9aa0b8',
                                    fontFamily: "'DM Sans', sans-serif",
                                    transition: 'all 0.15s'
                                }}>
                                {q}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Messages */}
            {messages.length > 0 && (
                <div style={{
                    maxHeight: 400, overflowY: 'auto',
                    padding: '16px 20px',
                    display: 'flex', flexDirection: 'column', gap: 16
                }}>
                    {messages.map((msg, i) => (
                        <div key={i} style={{
                            display: 'flex',
                            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            animation: 'fadeUp 0.3s ease'
                        }}>
                            {/* AI Avatar */}
                            {msg.role === 'assistant' && (
                                <div style={{
                                    width: 28, height: 28, borderRadius: 8,
                                    background: '#4fffb0', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                    fontSize: 14, flexShrink: 0, marginRight: 10, marginTop: 2
                                }}>
                                    <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                                        <rect x="2" y="10" width="3" height="6" rx="1" fill="#0b0d11" />
                                        <rect x="7" y="7" width="3" height="9" rx="1" fill="#0b0d11" />
                                        <rect x="12" y="3" width="3" height="13" rx="1" fill="#0b0d11" />
                                    </svg>
                                </div>
                            )}

                            {/* Message Bubble */}
                            <div style={{
                                maxWidth: '75%',
                                padding: '10px 14px',
                                borderRadius: msg.role === 'user'
                                    ? '12px 12px 4px 12px'
                                    : '12px 12px 12px 4px',
                                background: msg.role === 'user'
                                    ? 'rgba(79,255,176,0.1)'
                                    : '#1a1e28',
                                border: msg.role === 'user'
                                    ? '1px solid rgba(79,255,176,0.2)'
                                    : '1px solid #252a38',
                                fontSize: 13,
                                color: '#e8ecf5',
                                lineHeight: 1.7,
                                fontFamily: "'DM Sans', sans-serif",
                                whiteSpace: 'pre-wrap'
                            }}>
                                {msg.content.split('\n').map((line, i) => {
                                    // Convert **text** to bold
                                    const parts = line.split(/\*\*(.*?)\*\*/g)
                                    return (
                                        <div key={i} style={{ marginBottom: parts.length > 1 ? 4 : 0 }}>
                                            {parts.map((part, j) =>
                                                j % 2 === 1
                                                    ? <strong key={j} style={{ color: '#e8ecf5', fontWeight: 600 }}>{part}</strong>
                                                    : <span key={j}>{part}</span>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>

                            {/* User Avatar */}
                            {msg.role === 'user' && (
                                <div style={{
                                    width: 28, height: 28, borderRadius: 8,
                                    background: '#2e3447', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                    fontSize: 12, flexShrink: 0, marginLeft: 10,
                                    marginTop: 2, color: '#6b7491',
                                    fontFamily: "'DM Mono', monospace", fontWeight: 600
                                }}>
                                    U
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Loading indicator */}
                    {loading && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: 8,
                                background: '#4fffb0', display: 'flex',
                                alignItems: 'center', justifyContent: 'center', flexShrink: 0
                            }}>
                                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                                    <rect x="2" y="10" width="3" height="6" rx="1" fill="#0b0d11" />
                                    <rect x="7" y="7" width="3" height="9" rx="1" fill="#0b0d11" />
                                    <rect x="12" y="3" width="3" height="13" rx="1" fill="#0b0d11" />
                                </svg>
                            </div>
                            <div style={{
                                display: 'flex', gap: 4, alignItems: 'center',
                                padding: '10px 14px', borderRadius: '12px 12px 12px 4px',
                                background: '#1a1e28', border: '1px solid #252a38'
                            }}>
                                {[0, 1, 2].map(i => (
                                    <div key={i} style={{
                                        width: 6, height: 6, borderRadius: '50%',
                                        background: '#4fffb0',
                                        animation: 'barPulse 1s ease-in-out infinite',
                                        animationDelay: `${i * 0.2}s`
                                    }} />
                                ))}
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>
            )}

            {/* Input Area */}
            <div style={{
                padding: '12px 16px',
                borderTop: '1px solid #252a38',
                display: 'flex', gap: 10, alignItems: 'flex-end'
            }}>
                <textarea
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Ask a follow-up question... (Enter to send)"
                    rows={1}
                    style={{
                        flex: 1, background: '#1a1e28',
                        border: '1px solid #2e3447', borderRadius: 10,
                        color: '#e8ecf5', fontFamily: "'DM Sans', sans-serif",
                        fontSize: 13, padding: '10px 14px',
                        outline: 'none', resize: 'none',
                        lineHeight: 1.6
                    }}
                />
                <button
                    onClick={() => sendMessage()}
                    disabled={loading || !input.trim()}
                    style={{
                        background: loading || !input.trim() ? '#2e3447' : '#4fffb0',
                        color: loading || !input.trim() ? '#6b7491' : '#0b0d11',
                        border: 'none', borderRadius: 10,
                        padding: '10px 16px', cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 13, fontWeight: 600,
                        transition: 'all 0.15s', whiteSpace: 'nowrap'
                    }}>
                    Send ↑
                </button>
            </div>
        </div>
    )
}
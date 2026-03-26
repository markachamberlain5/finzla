import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SLIDES = [
  {
    emoji: '🔗',
    title: 'All your money,\none place.',
    body: 'Connect every bank, card, and wallet. Finzla brings your full financial picture together instantly.',
  },
  {
    emoji: '📊',
    title: 'See where it\nreally goes.',
    body: 'Smart categorisation and live insights show you exactly how your money moves — no guesswork.',
  },
  {
    emoji: '🎯',
    title: 'Hit your goals\nfaster.',
    body: 'Set targets, track progress, and get nudges that actually help you stay on track.',
  },
]

export default function Onboarding() {
  const [slide, setSlide] = useState(0)
  const navigate = useNavigate()
  const isLast = slide === SLIDES.length - 1

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-forest-teal-dark)',
      minHeight: '100vh',
      minHeight: '100dvh',
    }}>
      {/* Header */}
      <div style={{ padding: '56px 32px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '24px',
          fontWeight: 800,
          color: 'var(--color-bright-turquoise)',
          letterSpacing: '-0.02em',
        }}>finzla</span>
        {!isLast && (
          <button
            onClick={() => navigate('/dashboard')}
            style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', background: 'none' }}
          >Skip</button>
        )}
      </div>

      {/* Slide content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 32px' }}>
        <div style={{
          fontSize: '72px',
          marginBottom: '32px',
          animation: 'fadeUp 0.4s ease',
        }}>{SLIDES[slide].emoji}</div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '40px',
          fontWeight: 800,
          color: 'var(--color-white)',
          lineHeight: 1.1,
          whiteSpace: 'pre-line',
          marginBottom: '16px',
          letterSpacing: '-0.03em',
        }}>{SLIDES[slide].title}</h1>
        <p style={{
          fontSize: '16px',
          color: 'rgba(255,255,255,0.65)',
          lineHeight: 1.6,
          fontWeight: 300,
          maxWidth: '320px',
        }}>{SLIDES[slide].body}</p>
      </div>

      {/* Dots */}
      <div style={{ display: 'flex', gap: '8px', padding: '0 32px 32px' }}>
        {SLIDES.map((_, i) => (
          <div key={i} style={{
            width: i === slide ? '24px' : '8px',
            height: '8px',
            borderRadius: '4px',
            background: i === slide ? 'var(--color-bright-turquoise)' : 'rgba(255,255,255,0.2)',
            transition: 'all 0.3s ease',
          }} />
        ))}
      </div>

      {/* CTA */}
      <div style={{ padding: '0 24px 48px' }}>
        <button
          onClick={() => isLast ? navigate('/dashboard') : setSlide(s => s + 1)}
          style={{
            width: '100%',
            padding: '18px',
            background: 'var(--color-bright-turquoise)',
            color: 'var(--color-charcoal)',
            fontSize: '16px',
            fontWeight: 700,
            borderRadius: 'var(--radius-full)',
            letterSpacing: '-0.01em',
            transition: 'transform 0.15s, background 0.15s',
          }}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          {isLast ? 'Get started' : 'Continue'}
        </button>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

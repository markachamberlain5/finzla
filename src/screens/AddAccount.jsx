import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Search } from 'lucide-react'

const BANKS = [
  { name: 'Access Bank',           initial: 'A',   color: '#E87B2C' },
  { name: 'Zenith Bank',           initial: 'Z',   color: '#C0143C' },
  { name: 'GTBank',                initial: 'F',   color: '#F37021' },
  { name: 'First Bank',            initial: 'F',   color: '#0A6B3C' },
  { name: 'FCMB',                  initial: 'F',   color: '#1E7B4B' },
  { name: 'Stanbic IBTC',          initial: 'S',   color: '#1B3A6B' },
  { name: 'UBA',                   initial: 'UBA', color: '#C0143C' },
  { name: 'Ecobank',               initial: 'E',   color: '#1B3A6B' },
  { name: 'Standard Chartered',    initial: 'S',   color: '#0A5C36' },
  { name: 'Fidelity Bank',         initial: 'F',   color: '#1A5C2E' },
  { name: 'WEMA Bank',             initial: 'W',   color: '#6B2FA0' },
  { name: 'Heritage Bank',         initial: 'H',   color: '#D4A017' },
  { name: 'Polaris Bank',          initial: 'P',   color: '#1B3A6B' },
  { name: 'Providus Bank',         initial: 'P',   color: '#1B3A6B' },
  { name: 'Sterling Bank',         initial: 'S',   color: '#C0143C' },
  { name: 'Union Bank',            initial: 'U',   color: '#1B3A6B' },
  { name: 'Unity Bank',            initial: 'U',   color: '#8B1A1A' },
  { name: 'Titan Trust Bank',      initial: 'T',   color: '#E87B2C' },
  { name: 'Kuda Bank',             initial: 'K',   color: '#5B2D8E' },
  { name: 'OPay',                  initial: 'O',   color: '#1A8C3E' },
  { name: 'PalmPay',               initial: 'P',   color: '#C0143C' },
  { name: 'Carbon',                initial: 'C',   color: '#1A8C3E' },
  { name: 'VFD Microfinance Bank', initial: 'V',   color: '#E87B2C' },
  { name: 'Rubies Bank',           initial: 'R',   color: '#C0143C' },
  { name: 'Moniepoint',            initial: 'M',   color: '#1B3A6B' },
]

export default function AddAccount() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const filtered = BANKS.filter(b =>
    b.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--color-white)', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '56px 20px 16px', gap: '12px' }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', padding: '4px', color: 'var(--color-charcoal)' }}
        >
          <ArrowLeft size={22} />
        </button>
        <h1 style={{ flex: 1, textAlign: 'center', fontSize: '17px', fontWeight: 600, color: 'var(--color-charcoal)', marginRight: '30px' }}>
          Adding account
        </h1>
      </div>

      {/* Search */}
      <div style={{ padding: '0 16px 16px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'var(--color-surface-1)',
          borderRadius: 'var(--radius-full)',
          padding: '10px 16px',
          border: '1px solid var(--color-surface-2)',
        }}>
          <Search size={16} color="var(--color-charcoal-60)" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for your bank"
            style={{
              flex: 1, background: 'none', border: 'none',
              fontSize: '14px', color: 'var(--color-charcoal)',
            }}
          />
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, padding: '0 16px' }}>
        <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-charcoal-60)', marginBottom: '12px' }}>
          Please choose a bank
        </p>
        <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-surface-2)' }}>
          {filtered.map((bank, i) => (
            <button
              key={bank.name}
              onClick={() => navigate('/select-account', { state: { bank } })}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
                padding: '14px 16px',
                background: 'none',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--color-surface-2)' : 'none',
                textAlign: 'left',
              }}
            >
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: bank.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <span style={{ color: 'white', fontWeight: 700, fontSize: bank.initial.length > 1 ? '9px' : '14px' }}>
                  {bank.initial}
                </span>
              </div>
              <span style={{ flex: 1, fontSize: '15px', fontWeight: 500, color: 'var(--color-charcoal)' }}>
                {bank.name}
              </span>
              <ChevronRight size={16} color="var(--color-charcoal-60)" />
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '20px 16px 32px', fontSize: '13px', color: 'var(--color-charcoal-60)' }}>
        Can't find your institution?{' '}
        <span style={{ color: '#00A896', fontWeight: 500, cursor: 'pointer' }}>Click here</span>
      </div>
    </div>
  )
}

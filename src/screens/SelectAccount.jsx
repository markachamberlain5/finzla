import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const MOCK_ACCOUNTS = [
  { type: 'Savings_account', balance: 345.00, number: '059305344' },
  { type: 'Current',         balance: 345.00, number: '059305344' },
  { type: 'Current',         balance: 345.00, number: '059305344' },
]

export default function SelectAccount() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const bank = state?.bank ?? { name: 'Bank', initial: 'B', color: '#1A4A45' }

  const [selected, setSelected] = useState(null)

  const hasSelected = selected !== null

  function handleAction() {
    if (!hasSelected) return
    navigate('/accounts')
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--color-surface-1)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '56px 20px 16px', background: 'var(--color-white)', gap: '12px' }}>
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

      {/* Bank identity */}
      <div style={{ background: 'var(--color-white)', paddingBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '18px',
          background: bank.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: bank.initial.length > 1 ? '14px' : '28px' }}>
            {bank.initial}
          </span>
        </div>
        <p style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-charcoal)' }}>{bank.name}</p>
        <p style={{ fontSize: '14px', color: 'var(--color-charcoal-60)', textAlign: 'center', maxWidth: '260px', lineHeight: 1.5 }}>
          Please select the account you would like to continue with
        </p>
      </div>

      {/* Account list */}
      <div style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
        {MOCK_ACCOUNTS.map((acc, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            style={{
              width: '100%', textAlign: 'left',
              background: 'var(--color-white)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px',
              boxShadow: 'var(--shadow-sm)',
              border: selected === i ? '1.5px solid var(--color-bright-turquoise)' : '1.5px solid var(--color-surface-2)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              transition: 'border-color 0.15s',
            }}
          >
            <div>
              <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-charcoal)', marginBottom: '4px' }}>
                {acc.type}
              </p>
              <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-charcoal)', marginBottom: '4px' }}>
                ₦{acc.balance.toFixed(2)}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)' }}>{acc.number}</p>
            </div>
            <div style={{
              width: '22px', height: '22px', borderRadius: '50%',
              border: selected === i ? '6px solid var(--color-bright-turquoise)' : '2px solid #D0D0D0',
              flexShrink: 0,
              transition: 'border 0.15s',
            }} />
          </button>
        ))}
      </div>

      {/* CTA */}
      <div style={{ padding: '16px 16px 36px', background: 'var(--color-white)', borderTop: '1px solid var(--color-surface-2)' }}>
        <button
          onClick={handleAction}
          style={{
            width: '100%', padding: '16px',
            background: hasSelected ? '#00A896' : '#B0C8C6',
            color: 'white', fontWeight: 600, fontSize: '16px',
            borderRadius: 'var(--radius-full)',
            transition: 'background 0.2s',
          }}
        >
          {hasSelected ? 'Continue' : 'Set up'}
        </button>
      </div>
    </div>
  )
}

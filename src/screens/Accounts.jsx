import { Plus, RefreshCw, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const ACCOUNTS = [
  { name: 'Monzo', type: 'Personal Current', balance: 3241.80, number: '•••• 4521', color: '#FF6B35', change: +124.50 },
  { name: 'Barclays', type: 'Savings Account', balance: 12500.00, number: '•••• 0032', color: '#00B4D8', change: +50.00 },
  { name: 'American Express', type: 'Credit Card', balance: -847.20, number: '•••• 7788', color: '#7B2FBE', change: -847.20 },
  { name: 'Vanguard ISA', type: 'Stocks & Shares', balance: 8320.45, number: 'ISA', color: '#2ECC71', change: +312.10 },
]

export default function Accounts() {
  const navigate = useNavigate()
  const total = ACCOUNTS.reduce((s, a) => s + a.balance, 0)

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, var(--color-forest-teal-dark) 0%, var(--color-forest-teal) 100%)',
        padding: '56px 24px 28px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>Accounts</h1>
          <button style={{ background: 'rgba(255,255,255,0.12)', padding: '8px', borderRadius: 'var(--radius-full)', color: 'white' }}>
            <RefreshCw size={18} />
          </button>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '4px' }}>Total across all accounts</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 800, color: 'white', letterSpacing: '-0.04em' }}>
          £{total.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
        </h2>
      </div>

      {/* Account list */}
      <div style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {ACCOUNTS.map(acc => (
          <div key={acc.name} style={{
            background: 'var(--color-white)',
            borderRadius: 'var(--radius-lg)',
            padding: '16px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--color-surface-2)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}>
            <div style={{
              width: '48px', height: '48px',
              borderRadius: 'var(--radius-md)',
              background: acc.color + '18',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <div style={{ width: '20px', height: '14px', borderRadius: '3px', background: acc.color }} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-charcoal)' }}>{acc.name}</p>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)' }}>{acc.type} · {acc.number}</p>
              <p style={{
                fontSize: '11px', fontWeight: 500, marginTop: '2px',
                color: acc.change > 0 ? 'var(--color-positive)' : 'var(--color-negative)',
              }}>
                {acc.change > 0 ? '+' : ''}£{Math.abs(acc.change).toFixed(2)} this month
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px', fontWeight: 700,
                color: acc.balance < 0 ? 'var(--color-negative)' : 'var(--color-charcoal)',
                letterSpacing: '-0.02em',
              }}>£{Math.abs(acc.balance).toLocaleString('en-GB', { minimumFractionDigits: 2 })}</p>
              <ChevronRight size={16} color="var(--color-charcoal-60)" style={{ marginTop: '4px' }} />
            </div>
          </div>
        ))}

        {/* Add account */}
        <button
          onClick={() => navigate('/add-account')}
          style={{
            width: '100%', padding: '16px',
            background: 'var(--color-white)',
            border: '2px dashed var(--color-surface-2)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            color: 'var(--color-forest-teal)', fontWeight: 600, fontSize: '14px',
          }}>
          <Plus size={18} /> Add account
        </button>
      </div>

      <BottomNav />
    </div>
  )
}

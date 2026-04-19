import { Bell, User, ChevronRight, ShoppingCart, Utensils, Zap, Wifi, Pill, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const CONNECTED_ACCOUNTS = [
  { name: 'Lloyds bank', type: 'Current account', balance: 345.00 },
  { name: 'Lloyds bank', type: 'Current account', balance: 345.00 },
]

const SPENDING = [
  { label: 'Groceries', amount: 142.30, change: +3,  icon: ShoppingCart, color: '#E8F5F0', iconColor: '#00A896' },
  { label: 'Dining',    amount: 68.50,  change: +15, icon: Utensils,     color: '#E8F5F0', iconColor: '#00A896' },
  { label: 'Utilities', amount: 68.50,  change: +15, icon: Zap,          color: '#E8F5F0', iconColor: '#00A896' },
  { label: 'Airtime',   amount: 68.50,  change: +15, icon: Wifi,         color: '#E8F5F0', iconColor: '#00A896' },
  { label: 'Pharmacy',  amount: 68.50,  change: +15, icon: Pill,         color: '#E8F5F0', iconColor: '#00A896' },
]

const total = 6344.34

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--color-surface-1)', overflowY: 'auto' }}>

      {/* Top nav */}
      <div style={{
        background: 'var(--color-white)',
        padding: '52px 20px 14px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width: i === 0 ? 18 : i === 1 ? 14 : 10, height: '2.5px', background: '#00A896', borderRadius: '2px' }} />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 800, color: 'var(--color-charcoal)', letterSpacing: '-0.02em' }}>
            Finzla
          </span>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{ background: 'var(--color-surface-1)', borderRadius: 'var(--radius-full)', padding: '9px', color: 'var(--color-charcoal)', border: '1px solid var(--color-surface-2)' }}>
            <Bell size={18} />
          </button>
          <button style={{ background: 'var(--color-surface-1)', borderRadius: 'var(--radius-full)', padding: '9px', color: 'var(--color-charcoal)', border: '1px solid var(--color-surface-2)' }}>
            <User size={18} />
          </button>
        </div>
      </div>

      {/* Balance card */}
      <div style={{ padding: '20px 16px 0', position: 'relative' }}>
        {/* Stacked card shadow */}
        <div style={{
          position: 'absolute', top: '28px', left: '28px', right: '28px',
          height: '100px', borderRadius: '20px',
          background: '#2D6B80', opacity: 0.35,
        }} />
        <div style={{
          position: 'relative',
          background: '#1A3550',
          borderRadius: '20px',
          padding: '24px 20px',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', marginBottom: '8px' }}>Total Balance</p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '36px', fontWeight: 800,
            color: 'white', letterSpacing: '-0.03em', marginBottom: '16px',
          }}>
            ₦{total.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: 'var(--radius-full)',
            padding: '5px 12px',
          }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#00C896' }} />
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
              Across {CONNECTED_ACCOUNTS.length} connected accounts
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Connected Accounts */}
        <section>
          <p style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-charcoal)', marginBottom: '12px' }}>
            Connected Accounts
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {CONNECTED_ACCOUNTS.map((acc, i) => (
              <div key={i} style={{
                background: 'var(--color-white)',
                borderRadius: 'var(--radius-lg)',
                padding: '14px 16px',
                display: 'flex', alignItems: 'center', gap: '14px',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-surface-2)',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                  background: '#E8F5F0',
                  flexShrink: 0,
                }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-charcoal)' }}>{acc.name}</p>
                  <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)' }}>{acc.type}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-charcoal)', marginBottom: '4px' }}>
                    ₦{acc.balance.toFixed(2)}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                    <CheckCircle size={13} color="#00C896" fill="#00C896" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: '#00C896', fontWeight: 500 }}>Connected</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Spending */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <p style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-charcoal)' }}>Recent Spending</p>
            <button onClick={() => navigate('/transactions')} style={{ background: 'none', color: '#00A896', fontSize: '13px', fontWeight: 500 }}>
              See All
            </button>
          </div>
          <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-surface-2)' }}>
            {SPENDING.map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  padding: '14px 16px',
                  borderBottom: i < SPENDING.length - 1 ? '1px solid var(--color-surface-2)' : 'none',
                }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: 'var(--radius-md)',
                    background: item.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={18} color={item.iconColor} />
                  </div>
                  <p style={{ flex: 1, fontSize: '15px', fontWeight: 500, color: 'var(--color-charcoal)' }}>{item.label}</p>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                      ₦{item.amount.toFixed(2)}
                    </p>
                    <p style={{ fontSize: '11px', fontWeight: 500, color: item.change > 0 ? '#00C896' : '#FF5A5A' }}>
                      {item.change > 0 ? '+' : ''}{item.change}%
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Insight banner */}
        <div style={{
          background: '#00A896',
          borderRadius: 'var(--radius-lg)',
          padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: '12px',
          marginBottom: '8px',
        }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: 'var(--radius-md)',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, fontSize: '16px',
          }}>ℹ</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'white', marginBottom: '2px' }}>New Spending Insight available</p>
            <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.8)' }}>You've spent more on Eating Out this week</p>
          </div>
          <ChevronRight size={18} color="white" />
        </div>

      </div>

      <BottomNav />
    </div>
  )
}

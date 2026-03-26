import { useState } from 'react'
import { TrendingUp, TrendingDown, Bell, ChevronRight } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import { useNavigate } from 'react-router-dom'

const ACCOUNTS = [
  { name: 'Monzo', type: 'Current', balance: 3241.80, color: '#FF6B35', change: +2.4 },
  { name: 'Barclays', type: 'Savings', balance: 12500.00, color: '#00B4D8', change: +0.5 },
  { name: 'Amex', type: 'Credit', balance: -847.20, color: '#7B2FBE', change: -1.2 },
]

const RECENT_TXN = [
  { merchant: 'Pret a Manger', cat: 'Food & Drink', amount: -4.75, icon: '☕', date: 'Today' },
  { merchant: 'Spotify', cat: 'Subscriptions', amount: -11.99, icon: '🎵', date: 'Today' },
  { merchant: 'BACS Transfer', cat: 'Income', amount: +2800.00, icon: '💼', date: 'Yesterday' },
  { merchant: 'Sainsbury\'s', cat: 'Groceries', amount: -34.21, icon: '🛒', date: 'Yesterday' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const total = ACCOUNTS.reduce((s, a) => s + a.balance, 0)

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      {/* Hero header */}
      <div style={{
        background: 'linear-gradient(160deg, var(--color-forest-teal-dark) 0%, var(--color-forest-teal) 100%)',
        padding: '56px 24px 32px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background orb */}
        <div style={{
          position: 'absolute', top: '-40px', right: '-40px',
          width: '200px', height: '200px',
          background: 'var(--color-bright-turquoise)',
          borderRadius: '50%', opacity: 0.06,
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', marginBottom: '2px' }}>Good morning</p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '20px', fontWeight: 700,
              color: 'var(--color-white)',
            }}>Mark 👋</h2>
          </div>
          <button style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: 'var(--radius-full)',
            padding: '10px',
            color: 'white',
            position: 'relative',
          }}>
            <Bell size={20} />
            <span style={{
              position: 'absolute', top: '8px', right: '8px',
              width: '8px', height: '8px',
              background: 'var(--color-bright-turquoise)',
              borderRadius: '50%',
            }} />
          </button>
        </div>

        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '4px' }}>Total net worth</p>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '44px', fontWeight: 800,
            color: 'var(--color-white)',
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}>£{total.toLocaleString('en-GB', { minimumFractionDigits: 2 })}</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
          <TrendingUp size={14} color="var(--color-bright-turquoise)" />
          <span style={{ color: 'var(--color-bright-turquoise)', fontSize: '13px', fontWeight: 500 }}>+£142 this month</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Accounts */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', padding: '0 4px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, color: 'var(--color-charcoal)' }}>Accounts</h3>
            <button onClick={() => navigate('/accounts')} style={{ background: 'none', color: 'var(--color-forest-teal)', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '2px' }}>
              See all <ChevronRight size={14} />
            </button>
          </div>
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
            {ACCOUNTS.map(acc => (
              <div key={acc.name} style={{
                minWidth: '160px',
                background: 'var(--color-white)',
                borderRadius: 'var(--radius-lg)',
                padding: '16px',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-surface-2)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-sm)', background: acc.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: acc.color }} />
                  </div>
                  <span style={{
                    fontSize: '11px', fontWeight: 600,
                    color: acc.change > 0 ? 'var(--color-positive)' : 'var(--color-negative)',
                    background: (acc.change > 0 ? '#00C896' : '#FF5A5A') + '15',
                    padding: '2px 6px', borderRadius: 'var(--radius-full)',
                  }}>{acc.change > 0 ? '+' : ''}{acc.change}%</span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)', marginBottom: '2px' }}>{acc.name} · {acc.type}</p>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px', fontWeight: 700,
                  color: acc.balance < 0 ? 'var(--color-negative)' : 'var(--color-charcoal)',
                  letterSpacing: '-0.02em',
                }}>£{Math.abs(acc.balance).toLocaleString('en-GB', { minimumFractionDigits: 2 })}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Spending bar */}
        <section style={{
          background: 'var(--color-white)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--color-surface-2)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)' }}>Spent this month</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--color-charcoal)', letterSpacing: '-0.02em' }}>£1,240</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)' }}>Budget</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--color-charcoal)', letterSpacing: '-0.02em' }}>£2,000</p>
            </div>
          </div>
          <div style={{ height: '8px', background: 'var(--color-surface-2)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '62%', background: 'linear-gradient(90deg, var(--color-forest-teal), var(--color-bright-turquoise))', borderRadius: '4px', transition: 'width 0.6s ease' }} />
          </div>
          <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)', marginTop: '8px' }}>62% of budget used · 9 days left</p>
        </section>

        {/* Recent transactions */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', padding: '0 4px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, color: 'var(--color-charcoal)' }}>Recent activity</h3>
            <button onClick={() => navigate('/transactions')} style={{ background: 'none', color: 'var(--color-forest-teal)', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '2px' }}>
              See all <ChevronRight size={14} />
            </button>
          </div>
          <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-surface-2)' }}>
            {RECENT_TXN.map((txn, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '14px 16px',
                borderBottom: i < RECENT_TXN.length - 1 ? '1px solid var(--color-surface-2)' : 'none',
              }}>
                <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-surface-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>
                  {txn.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-charcoal)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{txn.merchant}</p>
                  <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)' }}>{txn.cat} · {txn.date}</p>
                </div>
                <p style={{
                  fontSize: '15px', fontWeight: 600,
                  color: txn.amount > 0 ? 'var(--color-positive)' : 'var(--color-charcoal)',
                  flexShrink: 0,
                }}>
                  {txn.amount > 0 ? '+' : ''}£{Math.abs(txn.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  )
}

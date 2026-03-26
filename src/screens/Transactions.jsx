import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import BottomNav from '../components/BottomNav'

const TRANSACTIONS = [
  { date: 'Today, 26 Mar', items: [
    { merchant: 'Pret a Manger', cat: 'Food & Drink', amount: -4.75, icon: '☕', account: 'Monzo' },
    { merchant: 'Spotify', cat: 'Subscriptions', amount: -11.99, icon: '🎵', account: 'Amex' },
    { merchant: 'TfL Oyster', cat: 'Transport', amount: -7.40, icon: '🚇', account: 'Monzo' },
  ]},
  { date: 'Yesterday, 25 Mar', items: [
    { merchant: 'BACS Transfer', cat: 'Income', amount: +2800.00, icon: '💼', account: 'Monzo' },
    { merchant: 'Sainsbury\'s', cat: 'Groceries', amount: -34.21, icon: '🛒', account: 'Monzo' },
    { merchant: 'Netflix', cat: 'Subscriptions', amount: -17.99, icon: '📺', account: 'Amex' },
  ]},
  { date: 'Tuesday, 24 Mar', items: [
    { merchant: 'Deliveroo', cat: 'Food & Drink', amount: -22.50, icon: '🍕', account: 'Amex' },
    { merchant: 'Amazon', cat: 'Shopping', amount: -49.99, icon: '📦', account: 'Amex' },
    { merchant: 'Interest', cat: 'Savings', amount: +4.17, icon: '🏦', account: 'Barclays' },
  ]},
]

const FILTERS = ['All', 'Income', 'Food', 'Transport', 'Shopping', 'Subs']

export default function Transactions() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, var(--color-forest-teal-dark) 0%, var(--color-forest-teal) 100%)',
        padding: '56px 24px 20px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>Activity</h1>
          <button style={{ background: 'rgba(255,255,255,0.12)', padding: '8px', borderRadius: 'var(--radius-full)', color: 'white' }}>
            <SlidersHorizontal size={18} />
          </button>
        </div>
        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search transactions..."
            style={{
              width: '100%', padding: '12px 14px 12px 40px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 'var(--radius-full)',
              color: 'white', fontSize: '14px',
            }}
          />
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ padding: '16px 16px 0', display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              flexShrink: 0,
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              fontSize: '13px', fontWeight: 500,
              background: activeFilter === f ? 'var(--color-forest-teal)' : 'var(--color-white)',
              color: activeFilter === f ? 'var(--color-white)' : 'var(--color-charcoal-60)',
              border: '1px solid',
              borderColor: activeFilter === f ? 'var(--color-forest-teal)' : 'var(--color-surface-2)',
              transition: 'all 0.2s',
            }}
          >{f}</button>
        ))}
      </div>

      {/* Transactions */}
      <div style={{ flex: 1, padding: '16px' }}>
        {TRANSACTIONS.map(group => (
          <div key={group.date} style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-charcoal-60)', marginBottom: '8px', padding: '0 4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{group.date}</p>
            <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-surface-2)' }}>
              {group.items.map((txn, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '14px 16px',
                  borderBottom: i < group.items.length - 1 ? '1px solid var(--color-surface-2)' : 'none',
                }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-surface-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>
                    {txn.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-charcoal)' }}>{txn.merchant}</p>
                    <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)' }}>{txn.cat} · {txn.account}</p>
                  </div>
                  <p style={{
                    fontSize: '15px', fontWeight: 600, flexShrink: 0,
                    color: txn.amount > 0 ? 'var(--color-positive)' : 'var(--color-charcoal)',
                  }}>
                    {txn.amount > 0 ? '+' : ''}£{Math.abs(txn.amount).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  )
}

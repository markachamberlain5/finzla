import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import BottomNav from '../components/BottomNav'

const SPENDING_DATA = [
  { month: 'Oct', amount: 1820 },
  { month: 'Nov', amount: 2100 },
  { month: 'Dec', amount: 2840 },
  { month: 'Jan', amount: 1650 },
  { month: 'Feb', amount: 1920 },
  { month: 'Mar', amount: 1240 },
]

const CATEGORIES = [
  { name: 'Groceries', amount: 342, pct: 27, color: '#1A4A45' },
  { name: 'Food & Drink', amount: 218, pct: 18, color: '#00E5CC' },
  { name: 'Transport', amount: 154, pct: 12, color: '#00B4D8' },
  { name: 'Subscriptions', amount: 128, pct: 10, color: '#7B2FBE' },
  { name: 'Shopping', amount: 248, pct: 20, color: '#FF6B35' },
  { name: 'Other', amount: 150, pct: 13, color: '#E5E7EB' },
]

export default function Insights() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, var(--color-forest-teal-dark) 0%, var(--color-forest-teal) 100%)',
        padding: '56px 24px 28px',
      }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: 'white', letterSpacing: '-0.02em', marginBottom: '4px' }}>Insights</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>March 2026</p>
      </div>

      <div style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Spending trend */}
        <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-surface-2)' }}>
          <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>6-month spending</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, color: 'var(--color-charcoal)', letterSpacing: '-0.03em', marginBottom: '20px' }}>£1,240 <span style={{ fontSize: '14px', fontWeight: 400, color: 'var(--color-positive)' }}>↓ 35% vs Dec</span></p>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={SPENDING_DATA} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
              <defs>
                <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A4A45" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1A4A45" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#4D4D4D' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`£${v}`, 'Spent']} contentStyle={{ borderRadius: '8px', border: '1px solid #EAEFEE', fontSize: '12px' }} />
              <Area type="monotone" dataKey="amount" stroke="#1A4A45" strokeWidth={2} fill="url(#tealGradient)" dot={{ fill: '#1A4A45', r: 3 }} activeDot={{ r: 5, fill: '#00E5CC' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category breakdown */}
        <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-surface-2)' }}>
          <p style={{ fontSize: '12px', color: 'var(--color-charcoal-60)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Spending by category</p>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie data={CATEGORIES} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="pct" stroke="none">
                  {CATEGORIES.map((cat, i) => <Cell key={i} fill={cat.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {CATEGORIES.filter(c => c.name !== 'Other').map(cat => (
                <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: cat.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: 'var(--color-charcoal)', flex: 1 }}>{cat.name}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-charcoal)' }}>£{cat.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Savings goal */}
        <div style={{
          background: 'linear-gradient(135deg, var(--color-forest-teal-dark), var(--color-forest-teal-light))',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
        }}>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Holiday fund</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, color: 'white', letterSpacing: '-0.03em', marginBottom: '4px' }}>£1,650 <span style={{ fontSize: '14px', fontWeight: 400, opacity: 0.6 }}>of £3,000</span></p>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.15)', borderRadius: '3px', margin: '16px 0 8px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '55%', background: 'var(--color-bright-turquoise)', borderRadius: '3px' }} />
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>55% complete · on track for July ✈️</p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

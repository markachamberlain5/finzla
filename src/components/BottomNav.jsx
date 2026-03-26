import { useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, CreditCard, ArrowLeftRight, BarChart2, User } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { path: '/accounts', icon: CreditCard, label: 'Accounts' },
  { path: '/transactions', icon: ArrowLeftRight, label: 'Activity' },
  { path: '/insights', icon: BarChart2, label: 'Insights' },
  { path: '/profile', icon: User, label: 'Profile' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <nav style={{
      position: 'sticky',
      bottom: 0,
      background: 'var(--color-white)',
      borderTop: '1px solid var(--color-surface-2)',
      display: 'flex',
      padding: '8px 0 max(8px, env(safe-area-inset-bottom))',
      zIndex: 100,
    }}>
      {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
        const active = pathname === path
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              background: 'none',
              padding: '4px 0',
              color: active ? 'var(--color-forest-teal)' : 'var(--color-charcoal-60)',
              transition: 'color 0.2s',
            }}
          >
            <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
            <span style={{
              fontSize: '10px',
              fontWeight: active ? 600 : 400,
              letterSpacing: '0.02em',
            }}>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}

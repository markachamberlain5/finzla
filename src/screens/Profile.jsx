import { ChevronRight, Shield, Bell, CreditCard, HelpCircle, LogOut, Moon, Fingerprint } from 'lucide-react'
import BottomNav from '../components/BottomNav'

const MENU = [
  { section: 'Security', items: [
    { icon: Fingerprint, label: 'Biometric login', right: 'On' },
    { icon: Shield, label: 'Two-factor auth', right: 'Enabled' },
  ]},
  { section: 'Preferences', items: [
    { icon: Bell, label: 'Notifications', right: '' },
    { icon: Moon, label: 'Dark mode', right: 'Off' },
    { icon: CreditCard, label: 'Connected accounts', right: '4' },
  ]},
  { section: 'Support', items: [
    { icon: HelpCircle, label: 'Help & FAQ', right: '' },
    { icon: LogOut, label: 'Sign out', right: '', danger: true },
  ]},
]

export default function Profile() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, var(--color-forest-teal-dark) 0%, var(--color-forest-teal) 100%)',
        padding: '56px 24px 32px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        <div style={{
          width: '72px', height: '72px',
          borderRadius: '50%',
          background: 'var(--color-bright-turquoise)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: '28px', fontWeight: 800,
          color: 'var(--color-charcoal)',
          marginBottom: '12px',
          border: '3px solid rgba(255,255,255,0.2)',
        }}>M</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'white', letterSpacing: '-0.02em' }}>Mark Chamberlain</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginTop: '2px' }}>mark@finzla.app</p>
        <div style={{ marginTop: '16px', background: 'rgba(255,255,255,0.12)', borderRadius: 'var(--radius-full)', padding: '6px 16px' }}>
          <span style={{ color: 'var(--color-bright-turquoise)', fontSize: '12px', fontWeight: 600 }}>✦ Finzla Pro</span>
        </div>
      </div>

      {/* Menu */}
      <div style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {MENU.map(group => (
          <div key={group.section}>
            <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-charcoal-60)', marginBottom: '8px', padding: '0 4px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{group.section}</p>
            <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-surface-2)' }}>
              {group.items.map((item, i) => (
                <div key={item.label} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '15px 16px',
                  borderBottom: i < group.items.length - 1 ? '1px solid var(--color-surface-2)' : 'none',
                  cursor: 'pointer',
                }}>
                  <div style={{ width: '34px', height: '34px', borderRadius: 'var(--radius-sm)', background: item.danger ? '#FFF0F0' : 'var(--color-surface-1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <item.icon size={16} color={item.danger ? 'var(--color-negative)' : 'var(--color-forest-teal)'} />
                  </div>
                  <span style={{ flex: 1, fontSize: '14px', fontWeight: 500, color: item.danger ? 'var(--color-negative)' : 'var(--color-charcoal)' }}>{item.label}</span>
                  {item.right && <span style={{ fontSize: '13px', color: 'var(--color-charcoal-60)' }}>{item.right}</span>}
                  <ChevronRight size={16} color="var(--color-charcoal-60)" />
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

import { Routes, Route, Navigate } from 'react-router-dom'
import Onboarding from './screens/Onboarding'
import Dashboard from './screens/Dashboard'
import Accounts from './screens/Accounts'
import Transactions from './screens/Transactions'
import Insights from './screens/Insights'
import Profile from './screens/Profile'
import AddAccount from './screens/AddAccount'
import SelectAccount from './screens/SelectAccount'

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/add-account" element={<AddAccount />} />
        <Route path="/select-account" element={<SelectAccount />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  )
}

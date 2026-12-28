import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Ebailhome.vue'
import login from '../views/auth/login.vue'
import AdminLogin from '../views/auth/adminlogin.vue'
import register from '../views/auth/register.vue'
import Notary from '../views/features/notaryprescreening.vue'
import Cashbond from '../views/features/cashbond.vue'
import Suretybond from '../views/features/suretybond.vue'
import ForgotPassword from '../views/auth/forgot-password.vue'
import ResetPassword from '../views/auth/reset-password.vue'
import MFA from '../views/auth/mfa.vue'
import ClientDashboard from '../views/client/dashboard.vue'
import ClientApplications from '../views/client/applications.vue'
import ClientApplicationNew from '../views/client/application-new.vue'
import ClientDocuments from '../views/client/documents.vue'
import ClientTracking from '../views/client/tracking.vue'
import ClientAppointments from '../views/client/appointments.vue'
import ClientPayments from '../views/client/payments.vue'
import ClientProfile from '../views/client/profile.vue'
import StaffDashboard from '../views/staff/dashboard.vue'
import StaffApplications from '../views/staff/applications.vue'
import StaffAppointments from '../views/staff/appointments.vue'
import StaffPayments from '../views/staff/payments.vue'
import AdminDashboard from '../views/admin/dashboard.vue'
import AdminLayout from '../components/layout/AdminLayout.vue'
import StaffLayout from '../components/layout/StaffLayout.vue'
import ClientLayout from '../components/layout/ClientLayout.vue'
import RoleMenuPage from '../views/shared/RoleMenuPage.vue'
import { requireSupabase } from '../supabase/supabase.js'

const clientMenuPages = [
  ['refunds', 'Refund requests', 'Request and review refunds for your payments.'],
  ['notifications', 'Notifications', 'Review updates and messages about your account.'],
  ['feedback', 'Feedback', 'Share feedback about iBail services.'],
  ['profile', 'Profile', 'Review and maintain your account details.'],
  ['support', 'Support', 'Find help or contact the iBail team.']
]

const staffMenuPages = [
  ['client-records', 'Client records', 'Review authorized client records.'],
  ['notifications', 'Notifications', 'Review assigned staff updates and alerts.']
]

const adminMenuPages = [
  ['analytics', 'Analytics', 'Monitor application and service trends.', ['Applications', 'Users', 'Services']],
  ['collections', 'Collections', 'Review payment collections and reconciliation.', ['Payments', 'Collections', 'Receipts']],
  ['refunds', 'Refund approval', 'Review and decide refund requests.', ['Pending', 'Approved', 'Rejected']],
  ['accounts', 'Accounts', 'Manage client and staff accounts.', ['Clients', 'Staff', 'Administrators']],
  ['inquiries', 'Inquiries', 'Review inquiries and reply by email.', ['Unread', 'Replied', 'Archived']],
  ['feedback', 'Feedback moderation', 'Moderate client feedback.', ['Pending', 'Approved', 'Hidden']],
  ['audit-logs', 'Audit logs', 'Review append-only system activity.'],
  ['settings', 'Settings', 'Manage system settings.', ['General', 'Fees', 'Services']],
  ['backup', 'Backup', 'Manage backups with 30-day retention.', ['Recent backups', 'Retention']],
  ['reports', 'Reports', 'Generate operational and collection reports.', ['Applications', 'Payments', 'Appointments']]
]

const routes = [
  { path: '/', component: Home },
  { path: '/login', name: 'login', component: login, meta: { hideShell: true } },
  { path: '/admin/login', name: 'admin-login', component: AdminLogin, meta: { hideShell: true } },
  { path: '/register', name: 'register', component: register, meta: { hideShell: true } },
  { path: '/forgot-password', name: 'forgot-password', component: ForgotPassword },
  { path: '/reset-password', name: 'reset-password', component: ResetPassword },
  { path: '/mfa', name: 'mfa', component: MFA, meta: { authenticated: true } },
  {
    path: '/client',
    component: ClientLayout,
    meta: { authenticated: true, roles: ['client'], hideShell: true },
    children: [
      { path: '', name: 'client', component: ClientDashboard },
      { path: 'applications', name: 'client-applications', component: ClientApplications },
      { path: 'applications/new', name: 'client-application-new', component: ClientApplicationNew },
      { path: 'documents', name: 'client-documents', component: ClientDocuments },
      { path: 'tracking', name: 'client-tracking', component: ClientTracking },
      { path: 'appointments', name: 'client-appointments', component: ClientAppointments },
      { path: 'payments', name: 'client-payments', component: ClientPayments },
      { path: 'profile', name: 'client-profile', component: ClientProfile },
      ...clientMenuPages.filter(([path]) => path !== 'profile').map(([path, title, description]) => ({
        path,
        name: `client-${path}`,
        component: RoleMenuPage,
        meta: { pageTitle: title, pageDescription: description }
      }))
    ]
  },
  {
    path: '/staff',
    component: StaffLayout,
    meta: { authenticated: true, roles: ['staff'], hideShell: true },
    children: [
      { path: '', name: 'staff', component: StaffDashboard },
      { path: 'applications', name: 'staff-applications', component: StaffApplications },
      { path: 'appointments', name: 'staff-appointments', component: StaffAppointments },
      { path: 'payments', name: 'staff-payments', component: StaffPayments },
      ...staffMenuPages.map(([path, title, description]) => ({
        path,
        name: `staff-${path}`,
        component: RoleMenuPage,
        meta: { pageTitle: title, pageDescription: description }
      }))
    ]
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { authenticated: true, roles: ['admin'], hideShell: true },
    children: [
      { path: '', name: 'admin', component: AdminDashboard },
      ...adminMenuPages.map(([path, title, description, items]) => ({
        path,
        name: `admin-${path}`,
        component: RoleMenuPage,
        meta: { pageTitle: title, pageDescription: description, pageItems: items || [] }
      }))
    ]
  },
  { path: '/notary', name: 'notary', component: Notary },
  { path: '/cashbond', name: 'cashbond', component: Cashbond },
  { path: '/suretybond', name: 'suretybond', component: Suretybond }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

let idleTimer
let idleRole
const IDLE_MS = 15 * 60 * 1000

function resetIdleTimer(supabase, role = idleRole) {
  idleRole = role
  if (!['admin', 'staff'].includes(role)) return
  clearTimeout(idleTimer)
  idleTimer = setTimeout(async () => {
    await supabase.auth.signOut()
    window.location.assign('/login')
  }, IDLE_MS)
}

router.beforeEach(async (to) => {
  if (!to.meta.authenticated) return true

  const supabase = requireSupabase()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return { name: 'login', query: { redirect: to.fullPath } }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role,status')
    .eq('id', session.user.id)
    .maybeSingle()
  if (!profile || profile.status !== 'active') {
    await supabase.auth.signOut()
    return { name: 'login', query: { inactive: 'true' } }
  }

  const allowed = to.meta.roles
  if (allowed && !allowed.includes(profile.role)) return { name: profile.role }

  if (to.name !== 'mfa' && ['admin', 'staff'].includes(profile.role)) {
    if (import.meta.env.VITE_DEMO_SKIP_MFA === 'true') {
      resetIdleTimer(supabase, profile.role)
      return true
    }
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
    if (!aal || aal.currentLevel !== 'aal2') return { name: 'mfa' }
  }

  resetIdleTimer(supabase, profile.role)
  return true
})

window.addEventListener('pointerdown', () => resetIdleTimer(requireSupabase()))
window.addEventListener('keydown', () => resetIdleTimer(requireSupabase()))

export default router
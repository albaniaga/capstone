import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from './views/LandingPage.vue'
import LoginPage from '../views/LoginPage.vue'
import RegisterPage from '../views/RegisterPage.vue'
import StudentDashboard from '../views/StudentDashboard.vue'
import ScholarshipList from '../views/ScholarshipList.vue'
import ApplicationWizard from '../views/ApplicationWizard.vue'
import ApplicationStatus from '../views/ApplicationStatus.vue'
import AdminDashboard from '../views/AdminDashboard.vue'
import AdminApplications from '../views/AdminApplications.vue'
import AdminScholarships from '../views/AdminScholarships.vue'

const routes = [
  { path: '/', component: LandingPage },
  { path: '/login', component: LoginPage },
  { path: '/register', component: RegisterPage },
  { path: '/student/dashboard', component: StudentDashboard, meta: { requiresAuth: true, role: 'student' } },
  { path: '/student/scholarships', component: ScholarshipList, meta: { requiresAuth: true, role: 'student' } },
  { path: '/student/apply/:id', component: ApplicationWizard, meta: { requiresAuth: true, role: 'student' } },
  { path: '/student/status', component: ApplicationStatus, meta: { requiresAuth: true, role: 'student' } },
  { path: '/admin/dashboard', component: AdminDashboard, meta: { requiresAuth: true, role: 'admin' } },
  { path: '/admin/applications', component: AdminApplications, meta: { requiresAuth: true, role: 'admin' } },
  { path: '/admin/scholarships', component: AdminScholarships, meta: { requiresAuth: true, role: 'admin' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
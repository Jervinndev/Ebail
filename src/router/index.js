import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Ebailhome.vue'
import login from '../views/auth/login.vue'
import AdminLogin from '../views/auth/adminlogin.vue'
import register from '../views/auth/register.vue'
import Notary from '../views/features/notaryprescreening.vue'
import Cashbond from '../views/features/cashbond.vue'
import Suretybond from '../views/features/suretybond.vue'

const routes = [
    { path: '/', component: Home },
    { path: '/login', name: 'login', component: login },
    { path: '/admin/login', name: 'admin-login', component: AdminLogin },
    { path: '/register', name: 'register', component: register },
    { path: '/notary', name: 'notary', component: Notary },
    { path: '/cashbond', name: 'cashbond', component: Cashbond },
    { path: '/suretybond', name: 'suretybond', component: Suretybond }
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
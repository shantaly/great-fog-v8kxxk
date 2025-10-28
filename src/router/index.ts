import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../views/Dashboard.vue';
import Notifications from '../views/Notifications.vue';
import Admin from '../views/Admin.vue';
import Profile from '../views/Profile.vue';
import Login from '../views/Login.vue';
import ContactForm from '../views/ContactForm.vue';
import RegistrationForm from '../views/RegistrationForm.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: Dashboard,
    },
    {
      path: '/notifications',
      name: 'Notifications',
      component: Notifications,
    },
    {
      path: '/admin',
      name: 'Admin',
      component: Admin,
    },
    {
      path: '/profile',
      name: 'Profile',
      component: Profile,
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
    },
    {
      path: '/contact',
      name: 'Contact',
      component: ContactForm,
    },
    {
      path: '/register',
      name: 'Register',
      component: RegistrationForm,
    },
  ],
});

export default router;

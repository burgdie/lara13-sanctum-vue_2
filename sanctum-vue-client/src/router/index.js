import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Dashboard from '../views/Dashboard.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import middlewarePipeline from './middlewarePipeline'
import redirectIfGuest from '@/middleware/redirectIfGuest.js'
import redirectIfAuthenticated from '@/middleware/redirectIfAuthenticated.js'
import Index from '../views/Student/Index.vue'
import Create from '../views/Student/Create.vue'
import Edit from '../views/Student/Edit.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
   
    {
      path: '/',
      name: 'home',
      component: Home,
    },
   
    {
      path: '/dashboard',
      name: 'dashboard',
      component: Dashboard,
      meta:{
        middleware:[redirectIfGuest]
      }
    },
    {
      path: '/students',
      name: 'students.index',
      component: Index,
      meta:{
        middleware:[redirectIfGuest]
      }
    },
    {
      path: '/students/:id/edit',
      name: 'students.edit',
      component: Edit,
      meta:{
        middleware:[redirectIfGuest]
      }
    },
    {
      path: '/students/create',
      name: 'students.create',
      component: Create,
      meta:{
        middleware:[redirectIfGuest]
      }
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta:{
        middleware:[redirectIfAuthenticated]
      }
    },
   
    {
      path: '/register',
      name: 'register',
      component: Register,
      meta:{
        middleware:[redirectIfAuthenticated]
      }
    },
   
  ],
});

  router.beforeEach((to, from) => {

    if(!to.meta.middleware?.length){
      return true;
    }
    
    //Get the middleware ;

    const middleware = to.meta.middleware;
      
    const context = {
      to,
      from,
      next: (params) => params || true,
    };

    //Call the first middleware
    return middleware[0]({
      ...context,
      next: middlewarePipeline(context, middleware, 1),
  });


  });

export default router

import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import JogosView from '@/views/JogosView.vue'
import PromocoesView from '@/views/PromocoesView.vue'
import ContatoView from '@/views/ContatoView.vue'
import NoticiasView from '@/views/NoticiasView.vue'
const routes = [
    {
    path: '/',
    name: 'Home',
    component: HomeView
    },
    {
    path: '/jogos',
    name: 'JogosView',
    component: JogosView
    },
    {
    path: '/promocoes',
    name: 'PromocoesView',
    component: PromocoesView
    },

    {
    path: '/contato',
    name: 'ContatoView',
    component: ContatoView
    },
    {
    path: '/noticias',
    name: 'NoticiasView',
    component: NoticiasView
    }
    ]
const router = createRouter({
history: createWebHistory(),
routes
})
export default router
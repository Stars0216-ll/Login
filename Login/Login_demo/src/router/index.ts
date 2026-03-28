import {createRouter,createWebHashHistory} from "vue-router"
import Home from "../views/Home.vue"
import Login from "../views/Login.vue"

const routes = [
    {
        path : "/" ,
        component : Login
    },
    {
        path: "/Home",
        component: Home
    }
]

const router = createRouter({
    history : createWebHashHistory(),
    routes
})

export default router
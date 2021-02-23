import Vue from 'vue'
import App from './App'
import store from './store'
import plugin from './js_sdk/admin-common/plugin.js'

Vue.config.productionTip = false

Vue.use(plugin)

App.mpType = 'app'

const app = new Vue({
    store,
    ...App
})
app.$mount()

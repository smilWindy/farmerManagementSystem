import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const modulesFiles = require.context('./modules', true, /\.js$/)
const modules = modulesFiles.keys().reduce((modules, modulePath) => {
    const moduleName = modulePath.replace(/^\.\/(.*)\.\w+$/, '$1')
    const value = modulesFiles(modulePath)
    modules[moduleName] = value.default
    return modules
}, {})

const store = new Vuex.Store({
    modules,
	// state存储百度身份证识别，从百度网站获取的三个数据
	state:{
		globalUrl:'/businessApi',
		AppID: "23043318",
		client_id:'dn6arOaGfZiuqqxN9hiMGUo0',
		client_secret: 'QZGlP95G6izet22UTXaqsfGSrZ9a7R5r'
	}
})

export default store

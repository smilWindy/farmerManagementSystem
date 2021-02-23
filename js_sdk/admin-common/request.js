import store from '@/store'
import config from '@/admin.config.js'
const debugOptions = config.navBar.debug
// const api = 'http://192.168.43.24'
const api = '/businessApi'
export function request(url, data,header, method = 'POST') {
	return new Promise((resolve,reject) => {
		header.Authorization = store.state.user.token;
		uni.request({
			url: api + url,
			data: data,
			method: method,
			header: header,
			success: (res) => {
				uni.hideLoading();
				resolve(res)
			},
			fail: (res) => {
				console.log(res);
				reject("网络错误")
			},
			complete: () => {
				// 不管接口调用成功、失败都会执行这个方法
			}
		})
	})
	// return uniCloud.callFunction({
	// 	name: functionName,
	// 	data: {
	// 		action,
	// 		data
	// 	}
	// }).then(({
	// 	result
	// }) => {
	// 	if (!result) {
	// 		return Promise.resolve(result)
	// 	}
	// 	if (result.code) {
	// 		if (typeof result.code === 'string' && result.code.indexOf('TOKEN_INVALID') === 0) {
	// 			uni.reLaunch({
	// 				url: config.login.url
	// 			})
	// 		}
	// 		const err = new Error(result.message)
	// 		err.code = result.code
	// 		return Promise.reject(err)
	// 	}
	// 	const {
	// 		token,
	// 		tokenExpired
	// 	} = result
	// 	if (token && tokenExpired) {
	// 		store.commit('user/SET_TOKEN', {
	// 			token,
	// 			tokenExpired
	// 		})
	// 	}
	// 	return Promise.resolve(result)
	// }).catch(err => {
	// 	showModal && uni.showModal({
	// 		content: err.message || '请求服务失败',
	// 		showCancel: false
	// 	})
	// 	if (debugOptions && debugOptions.enable === true) {
	// 		store.dispatch('error/add', {
	// 			err: err.toString(),
	// 			info: '$request("' + action + '")',
	// 			route: '',
	// 			time: new Date().toLocaleTimeString()
	// 		})
	// 	}
	// 	return Promise.reject(err)
	// })
}

export function initRequest(Vue) {
	Vue.prototype.sendRequestOfDefine = request
}

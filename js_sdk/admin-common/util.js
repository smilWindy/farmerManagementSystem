import {
    formatDate
} from '@/components/uni-dateformat/date-format.js'

import {
    request
} from './request.js'

function getDicts(dictType) {
	return new Promise((resolve,reject)=>{
		request('/system/dict/data/type/' + dictType,null,{},"GET").then(res=>{
			console.log("-----------数字字典----------")
			console.log(res);
			resolve(res)
		}).catch((error)=>{
			reject(error);
		})
	})
}

function formatBytes(bytes) {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
    if (bytes == 0) {
        return 'n/a'
    }
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)))
    if (i == 0) {
        return bytes + ' ' + sizes[i]
    }
    return (bytes / Math.pow(1024, i)).toFixed(1) + ' ' + sizes[i]
}

function getRole(roles) {
	let role = null;
    if(roles.length == 1){
    	role = roles[0];
    }else if(roles.length > 1){
    	let sortList = [];
    	for(let i=0; i<roles.length; i++){
    		sortList.push(parseInt(roles[i].roleSort));
    	}
    	sortList.sort(function(a, b){return a - b});
    	for(let i=0; i<roles.length; i++){
    		if(parseInt(roles[i].roleSort) == sortList[0]){
    			this.role = roles[i];
    			break;
    		}
    	}
    }
    return role;
}

export function initUtil(Vue) {
    Vue.prototype.$formatDate = formatDate
    Vue.prototype.$formatBytes = formatBytes
	Vue.prototype.$getRole = getRole
}

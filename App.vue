<script>
import {
	mapGetters,
	mapActions
} from 'vuex'
import config from '@/admin.config.js' 
export default {
	onLaunch: function() {
		console.log('App Launch');
		uni.navigateTo({
			url: config.login.url
		})
		// if (!this.isTokenValid) {
		// 	uni.navigateTo({
		// 		url: config.login.url
		// 	})
		// } else {
		// 	this.init()
		// }
	},
	onShow: function() {
		console.log('App Show');
	},
	onHide: function() {
		console.log('App Hide');
	}
};
</script>

<style>
@import '@/common/uni.css';
@import '@/common/uni-icons.css';
/* 解决头条小程序组件内引入字体不生效的问题 */
/* #ifdef MP-TOUTIAO */
@font-face {
	font-family: uniicons;
	src: url('/static/uni.ttf');
}
/* #endif */

/*导入字体图标*/
@font-face {
    font-family: 'iconfont';
    src: url('/static/iconfont/iconfont.ttf') format('truetype');
}
/*设置字体图标*/
.iconfont {
    font-family: "iconfont" !important;
    font-size: 1em;
    font-style: normal;
}
</style>

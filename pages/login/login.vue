<template>
	<view class="login-box">
		<view class="admin-logo">
			<image :src="logo" mode="heightFix"></image>
		</view>
		<!-- <view class="uni-header no-padding">
			<view class="uni-title">系统登录</view>
		</view> -->
		<view class="uni-container">
			<uni-forms ref="form" validateTrigger="bind" :rules="rules" @submit="submit">
				<uni-forms-item left-icon="person" class="icon-container" name="username" labelWidth="35">
					<input  @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="输入用户名/手机号"
					 @blur="binddata('username',$event.detail.value)" />
				</uni-forms-item>
				<uni-forms-item left-icon="locked" class="icon-container" name="password" labelWidth="35">
					<input @confirm="confirmForm('password',$event.detail.value)" class="uni-input-border" :password="showPassword"
					 placeholder="输入密码" @blur="binddata('password',$event.detail.value)" />
					<text class="uni-icon-password-eye pointer" :class="[!showPassword ? 'uni-eye-active' : '']" @click="changePassword">&#xe568;</text>
				</uni-forms-item>
				<uni-forms-item class="code_validate" name="code" labelWidth="35">
					<input @confirm="confirmForm('code',$event.detail.value)" class="uni-input-border code_item" placeholder="输入验证码" @blur="binddata('code',$event.detail.value)" />
					<image class="code_item image_define" :src="formData.img" mode="" @click="changeValidateCode"></image>
				</uni-forms-item>
				<view class="uni-button-group">
					<button class="uni-button uni-button-full" type="primary" :loading="loading" :disabled="loading" @click="submitForm">登录</button>
				</view>
			</uni-forms>
			<!-- <view class="uni-tips">
				<text class="uni-tips-text" @click="initAdmin">没有账号？点击注册</text>
			</view> -->
		</view>
	</view>
</template>

<script>
	import store from '@/store'
	import {
		mapMutations,
		mapActions
	} from 'vuex'
	import config from '@/admin.config.js'
	export default {
		data() {
			return {
				...config.navBar,
				showPassword: true,
				loading: false,
				formData: {
					username: '',
					password: '',
					uuid:'',
					img:"",
					code:''
				},
				rules: {
					// 对name字段进行必填验证
					username: {
						rules: [{
								required: true,
								errorMessage: '请输入账户',
							},
							{
								minLength: 1,
								maxLength: 30,
								errorMessage: '账户长度须在{minLength}到{maxLength}个字符',
							}
						]
					},
					// 对email字段进行必填验证
					password: {
						rules: [{
								required: true,
								errorMessage: '请输入正确的密码',
							},
							{
								minLength: 6,
								errorMessage: '密码长度须大于{minLength}个字符',
							}
						]
					},
					code: {
						rules: [{
								required: true,
								errorMessage: '请输入验证码',
							},
							{
								minLength: 1,
								errorMessage: '验证码不正确',
							}
						]
					}
				}
			}
		},
		mounted(){
			// // #ifdef H5
			// this.focus()
			// // #endif
		},
		created() {
			this.changeValidateCode();
			// this.testRequestApi()
		},
		methods: {
			// ...mapActions({
			// 	init: 'app/init'
			// }),
			// ...mapMutations({
			// 	setToken(commit, tokenInfo) {
			// 		commit('user/SET_TOKEN', tokenInfo)
			// 	}
			// }),
			testRequestApi(){
				this.sendRequestOfDefine('',{ "page": 1, "count": 5 },{}).then(res => {
					console.log(res)
				})
			},
			// 点击改变验证码
			changeValidateCode(){
				this.sendRequestOfDefine('/captchaImage',{},{},'GET').then(res =>{
					this.formData.img = 'data:image/jpeg;base64,'+ res.data.img;
					this.formData.code = res.data.code;
					this.formData.uuid = res.data.uuid;
				})
			},
			
			submit(event) {
				
				if (this.loading) {
					return
				}
				// 做表单验证时，必须加上下面这个步骤，否则，表单的验证错误提示信息不会展示出来，直接进入页面了
				const {
					errors,
					value
				} = event.detail
				
				if (errors) {
					return
				}
				// // #ifdef H5
				// this.$refs.passwordInput.$refs.input.blur()
				// // #endif
				this.loading = true
				// uni.navigateTo({
				// 	url: '../enterProject/enterProject'
				// })
				// 本地开发测试，不联调服务
				uni.switchTab({
					url: '../tabbar/workStation/workStation'
				});
				// 登录成功进入主页，联调后台服务
				this.formData.username = event.detail.value.username;
				this.formData.password = event.detail.value.password;
				this.formData.code = event.detail.value.code;
				// this.sendRequestOfDefine('/login', this.formData,{})
				// .then(res => {
				// 	this.loading = false;
				// 	console.log("登录成功后的返回结果");
				// 	console.log(res);
				// 	if(res.data.code == 200){
				// 		store.commit('user/SET_TOKEN',res.data.token);
				// 		// console.log("从store获取token："+store.state.user.token);
				// 		this.sendRequestOfDefine('/getInfo','',{},'GET').then(res=>{
				// 			console.log(res)
				// 			store.commit('user/SET_USER_INFO',res.data.user);
				// 			store.commit('user/SET_ROLES',res.data.user.roles);
				// 			store.commit('user/SET_PERMISSIONS',res.data.permissions);
				// 			store.commit('user/SET_ORG_INFO',res.data.user.dept);
				// 		})
				// 		uni.switchTab({
				// 			url: '../tabbar/workStation/workStation'
				// 		});
				// 	}else if(res.data.code != 200){
				// 		uni.showToast({
				// 			title:res.data.msg,
				// 			icon: ""
				// 		})
				// 		this.changeValidateCode();
				// 	}
				// })
			},
			confirmForm(name, value) {
				this.binddata(name, value)
				this.submitForm()
			},
			submitForm() {
				this.$refs.form.submit()
			},
			initAdmin() {
				uni.redirectTo({
					url: '/pages/init/init'
				})
			},
			changePassword: function() {
				this.showPassword = !this.showPassword;
			},
			// #ifdef H5
			focus: function () {
				this.$refs.usernameInput.$refs.input.focus()
			}
			// #endif
		}
	}
</script>

<style lang="scss" scoped>
	page {
		width: 100%;
		height: 100%;
		display: flex;
		justify-content: center;
		background-color: #fff;
	}
	.code_validate{
		display: flex;
		flex-direction: column;
		position: relative;
		.code_item{
			width: 45%;
			height: 100%;
		}
		.image_define{
			position: absolute;
			top: 0;
			right: 0;
		}
	}

	.login-box {
		position: relative;
		max-width: 420px;
		flex: 1;
		/* padding: 140px 35px 0; */
		margin: 0 auto;
		overflow: hidden;
	}


	.underline:hover {
		text-decoration: underline;
	}

	.uni-tips {
		display: flex;
		justify-content: center;
		margin-top: 15px;
	}

	.uni-tips-text {
		cursor: pointer;
		text-decoration: underline;
		font-size: 13px;
		color: #007AFF;
		opacity: 0.8;
	}

	.no-padding {
		padding: 0;
	}

	.admin-logo {
		display: flex;
		justify-content: center;
		/* margin-bottom: 30px; */
		background: #eee;
		padding: 80px;
	}

	.admin-logo image {
		height: 70px;
	}
</style>

<template>
	<view>
		<view class="head_image_container">
		</view>
		<view class="ids_image_container">
			<text class="tip_title">上传身份证头像面</text>
			<view class="tip_container">
				<view class="choose_image_container"  @click="chooseImage('head')">
					<uni-icons type="plusempty" color="#9e9e9e" size="50"></uni-icons>
					<text>点击上传</text>
				</view>
				<image class="define_image" v-if="headSideImagePath != ''" :src="headSideImagePath" mode="" @click="previewImages(headSideImagePath)"></image>
				<view v-else class="example_container">
					<text>示例：</text>
					<image class="tip_image" src="../../../static/define-icon/shenfenzhengzhengmian.png" mode=""></image>
				</view>
			</view>
		</view>
		<view class="ids_image_container">
			<text class="tip_title">上传身份证国徽面</text>
			<view class="tip_container">
				<view class="choose_image_container"  @click="chooseImage('icon')">
					<uni-icons type="plusempty" color="#9e9e9e" size="50"></uni-icons>
					<text>点击上传</text>
				</view>
				<image class="define_image" v-if="iconSideImagePath !=''" :src="iconSideImagePath" mode="" @click="previewImages(iconSideImagePath)"></image>
				<view v-else class="example_container">
					<text>示例：</text>
					<image class="tip_image" src="../../../static/define-icon/shenfenzhengbeimian.png" mode=""></image>
				</view>
			</view>
		</view>
		<view class="btn_container">
			<!-- <button type="default" class="opr_btn" @click="saveResources">保存材料</button> -->
			<button type="default" :disabled="loading" class="opr_btn"  @click="submitToApproval">保存并提交审核</button>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	import { pathToBase64, base64ToPath } from '../../../js_sdk/mmmm-image-tools/index.js'
	export default {
		data() {
			return {
				loading: false,
				globalUrl: store.state.globalUrl,
				personInfoData:store.state.user.userInfo,
				choosedImagesPaths:[],
				header:{},
				count:0,
				examineFormData:{
					userId: store.state.user.userInfo.userId,
					userName: store.state.user.userInfo.nickName,
					deptId: store.state.user.userInfo.deptId,
					deptName:store.state.user.userInfo.dept.deptName,
					examineType:'0'
				},
				submitImageArray:[], // 提交审核的图片数组
				choosedImagesPathsArray:['',''], //用户选择的图片数组，只做图片预览使用，因为这个数组中可能会有重复图片，所以只用作图片预览
				headSideImagePath: '', //身份证头像面
				iconSideImagePath: '', // 身份证国徽面
				header: {},
				formData:{},
				url: "", //图片上传的服务器地址
				
			};
		},
		onLoad: function (option) { //option为object类型，会序列化上个页面传递的参数
			console.log(option)
			
		},
		methods:{
			// 保存并提交材料审核
			submitToApproval(){
				let _this = this;
				_this.loading = true;
				_this.submitImageArray = [];
				_this.submitImageArray.push(_this.headSideImagePath);
				_this.submitImageArray.push(_this.iconSideImagePath);
				console.log(_this.submitImageArray);
				_this.confirmUpload(_this.submitImageArray);
				// for (let i = 0; i < _this.submitImageArray.length; i++) {
				// 	let item = _this.submitImageArray[i];
				// 	let base64Item = _this.pathToBase64(item);
				// }
			},
			confirmUpload(){
				let _this = this;
				_this.count = 0;
				// 身份证：0
				for (let i = 0; i < _this.submitImageArray.length; i++) {
					let item = _this.submitImageArray[i];
					let subUrl = item;
					_this.asyncUploadMethod(subUrl, i,'0');
				}
			},
			asyncUploadMethod(url, i,resourcesType) {
				const _this = this;
				_this.header.Authorization = store.state.user.token;
				_this.header.contentType = "multipart/form-data";
				console.log(_this.header);
				uni.uploadFile({
					url: _this.globalUrl+'/common/upload',
					filePath: url,
					name: 'file',
					header: _this.header,
					// formData: _this.formData, //请求中的其他数据
					success: (uploadFileRes) => {
						let fileInfo = JSON.parse(uploadFileRes.data);
						_this.saveFileToResources(fileInfo,resourcesType);
					},
					fail: (e) => {
						console.log(e);
					},
					complete: () => {
					}
				});
			},
			// 将返回的文件内容存到资源表
			saveFileToResources(fileInfo,resourcesType){
				let _this=this;
				let suffix = fileInfo.fileName.split('.')[1];
				let resourceParams = {
					userId: store.state.user.userInfo.userId,
					deptId: store.state.user.userInfo.deptId,
					createBy: store.state.user.userInfo.userId,
					createTime:new Date().getTime(),
					suffix: suffix,
					resources: fileInfo.fileName,
					resourcesType: resourcesType
				};
				_this.sendRequestOfDefine('/system/resources',resourceParams,{}).then(({data})=>{
					_this.count++;
					if(_this.count == _this.submitImageArray.length){
						// uni.showToast({
						// 	title: "资料上传成功"
						// });
						_this.approvalResources();
					}
				});
			},
			// 将材料提交审批
			approvalResources(){
				let _this = this;
				let examineParams = {
					userId: store.state.user.userInfo.userId,
					userName: store.state.user.userInfo.nickName,
					deptId: store.state.user.userInfo.deptId,
					deptName:store.state.user.userInfo.dept.deptName,
					examineType:'0' //入场审批
				};
				_this.sendRequestOfDefine('/system/examine',examineParams,{}).then(({data}) =>{
					if(data.code == 200){
						uni.showToast({
							title:"入场申请已提交，请等待审批"
						});
						_this.loading = false;
						// uni.navigateBack({
							
						// })
					}
				}).catch(err => {
					console.log(err)
				})
			},
			// // 保存身份证材料
			// saveResources(){
			// 	let _this = this;
			// 	_this.submitImageArray = [];
			// 	_this.submitImageArray.push(_this.headSideImagePath);
			// 	_this.submitImageArray.push(_this.iconSideImagePath);
			// 	console.log(_this.submitImageArray);
			// 	for (let i = 0; i < _this.submitImageArray.length; i++) {
			// 		let item = _this.submitImageArray[i];
			// 		let base64Item = _this.pathToBase64(item);
			// 		// let subUrl = item;
			// 		// _this.asyncUploadMethod(subUrl, i, (res) => {
			// 		// 	if (res) {
			// 		// 		console.log(res);
			// 		// 	}
			// 		// });
			// 	}
			// },
			// pathToBase64(path){
			// 	let _this = this;
			// 	pathToBase64(path).then(base64 => {
			// 		_this.base64ImageUpload(base64)
			// 	  }).catch(error => {
			// 	    console.error(error)
			// 	})
			// },
			// // base64图片上传
			// base64ImageUpload(base64Image){
			// 	// if(base64Image == undefined){
			// 	// 	return;
			// 	// }
			// 	console.log(base64Image)
			// 	let _this = this;
			// 	let params = {
			// 		userId: store.state.user.userInfo.userId,
			// 		deptId: store.state.user.userInfo.deptId,
			// 		resourcesType: '0', //身份证
			// 		resources: base64Image+'',
			// 		suffix: ''
			// 	};
			// 	_this.sendRequestOfDefine('/system/resources',params,{}).then(res =>{
			// 		console.log("文件上传接口")
			// 		console.log(res);
			// 		_this.approvalResources();
			// 	}).catch(err => {
			// 		console.log(err)
			// 	})
			// },
			// // 将材料提交审批
			// approvalResources(){
			// 	console.log("11111111111")
			// 	let _this = this;
			// 	_this.sendRequestOfDefine('/system/examine',_this.examineFormData,{}).then(({data}) =>{
			// 		if(data.code == 200){
			// 			uni.showToast({
			// 				title:"退场申请已提交，请等待审批"
			// 			})
			// 		}
			// 	}).catch(err => {
			// 		console.log(err)
			// 	})
			// },
			
			// // 图片上传接口
			// asyncUploadMethod(url, i, callback) {
			// 	const _this = this;
			// 	uni.uploadFile({
			// 		url: _this.url,
			// 		filePath: url,
			// 		name: 'file',
			// 		header: _this.headers,
			// 		formData: _this.formData, //请求中的其他数据
			// 		success: (uploadFileRes) => {
			// 			console.log(uploadFileRes)
			// 			// if (uploadFileRes.statusCode == 200) {
			// 			// 	let res = JSON.parse(uploadFileRes.data);
			// 			// 	/*注意 如果返回的结果字段不一样，请在这里做修改[res.code]*/
			// 			// 	if (res.code === 0 || res.code === '0') {
			// 			// 		//成功情况下
			// 			// 		_this.imgArray[i].result = true;
			// 			// 		res.code = 0;
			// 			// 		_this.imgArray[i].url = res.url; //这里
			// 			// 		callback(res.url);
			// 			// 	} else {
			// 			// 		_this.imgArray[i].result = false;
			// 			// 		_this.tipObj.prompt = "上传失败，请检查！";
			// 			// 		_this.tipObj.typeColor = _this.tipObj.error;
			// 			// 	}
			// 			// } else {
			// 			// 	_this.imgArray[i].result = false;
			// 			// }
			// 		},
			// 		fail: (e) => {
			// 			// _this.imgArray[i].result = false;
			// 			// _this.tipObj.prompt = "上传失败，请检查！";
			// 			// _this.tipObj.typeColor = _this.tipObj.error;
			// 			// console.log(e);
			// 		},
			// 		complete: () => {
			// 			// _this.imgArray[i].upload = true;
			// 			// _this.startUpload = false;
			// 			// _this.$forceUpdate();
			// 		}
			// 	});
			// },
			chooseImage(flag){
				var _this = this;
				uni.chooseImage({
					count: 1, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: ['camera','album'], //从相册选择
					success: function(res) {
						// _this.choosedImagesPathsArray = res.tempFilePaths;
						if(flag == 'head'){
							_this.headSideImagePath = res.tempFilePaths[0];
							_this.choosedImagesPathsArray[0]  = _this.headSideImagePath;
						}else if(flag == 'icon'){
							_this.iconSideImagePath = res.tempFilePaths[0];
							_this.choosedImagesPathsArray[1] = _this.iconSideImagePath;
						}
						console.log(_this.choosedImagesPathsArray)
						// 预览图片
						// _this.previewImages();
						
					},
					fail: function(err){
						console.log(err);
					},
					complete: function(res){
						console.log(res)
					}
				});
			},
			previewImages(current){
				let _this = this;
				uni.previewImage({
					current: current,
					urls: _this.choosedImagesPathsArray,
					longPressActions: {
						itemList: ['发送给朋友', '保存图片', '收藏'],
						success: function(data) {
							console.log('选中了第' + (data.tapIndex + 1) + '个按钮,第' + (data.index + 1) + '张图片');
						},
						fail: function(err) {
							console.log(err.errMsg);
						}
					}
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
	.btn_container{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		position: fixed;
		bottom: 0;
		width: 100%;
		background: #fff;
		padding: 5px;
		.opr_btn{
			background: #54b4fe;
			color: #fff;
		}
		.back_btn{
			background: orange;
			color: #fff;
		}
	}
	.btn_submit{
		margin: 0 20px;
	}
	.ids_image_container{
		margin: 20px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		.tip_title{
			padding-left: 5px;
			border-left: 5px solid #54b4fe;
			margin-bottom: 10px;
			color: #737373;
		}
		.tip_container{
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			width: 100%;
			padding: 20px 0;
			.tip_image{
				width: 200rpx;
				height: 200rpx;
			}
			.define_image{
				width: 400rpx;
				height: 200rpx;
			}
		}
		.example_container{
			display: flex;
			align-content: center;
			justify-content: center;
			align-items: center;
		}
		.choose_image_container{
			display: flex;
			justify-content: center;
			flex-direction: column;
			border: 1px solid #eee;
			padding: 10px;
			border-radius: 5px;
			color: #9e9e9e;
		}
	}
</style>

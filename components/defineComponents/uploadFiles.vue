<template>
	<view class="uni-container">
		<view class="choose_image_container">
			<text class="title">入场须知</text>
			<view class="img_common_container">
				<view class="click_upl" @click="chooseImage()">
					<uni-icons type="plusempty" color="#9e9e9e" size="40"></uni-icons>
					<text>点击上传</text>
				</view>
				<view class="image_item" v-for=" (item,index) in choosedImagesPathsOfRcxz" :key="index">
					<image class="define_image" :src="item" mode="" @click="previewImages(item,choosedImagesPathsOfRcxz)"></image>
				</view>	
			</view>
		</view>
		<view class="choose_image_container">
			<text class="title">劳动合同</text>
			<view class="img_common_container">
				<view class="click_upl" @click="choosedImagesOfLdht()">
					<uni-icons type="plusempty" color="#9e9e9e" size="40"></uni-icons>
					<text>点击上传</text>
				</view>	
				<view class="image_item" v-for=" (item,index) in choosedImagesPathsOfLdht" :key="index">
					<image class="define_image" :src="item" mode="" @click="previewImages(item,choosedImagesPathsOfLdht)"></image>
				</view>	
			</view>
		</view>
		<!-- <view class="choose_image_container">
			<text class="title">劳动协议</text>
			<view class="img_common_container">
				<view class="click_upl"  @click="chooseImageOfLdxy()">
					<uni-icons type="plusempty" color="#9e9e9e" size="40"></uni-icons>
					<text>点击上传</text>
				</view>
				<view class="image_item" v-for=" (item,index) in choosedImagesPathsOfLdxy" :key="index">
					<image class="define_image" :src="item" mode="" @click="previewImages(item,choosedImagesPathsOfLdxy)"></image>
				</view>
			</view>
		</view> -->
		<view class="btn_upl">
			<button class="uni-button uni-button-full btn_cancel" type="default" :loading="loading" :disabled="loading" @click="cacelUpload">取消</button>
			<button class="uni-button uni-button-full btn_confirm" type="default" :loading="loading" :disabled="loading" @click="confirmUpload">确定</button>
		</view>
	</view>
</template>

<script>
	import store from '@/store'
	export default {
		props:{
			nmgInfo:{
				type: Object,
				default: function() {
					return {}
				}
			},
		},
		data() {
			return {
				globalUrl: store.state.globalUrl,
				loading:false,
				count:0,
				choosedImagesPathsOfRcxz:[], //入场须知
				choosedImagesPathsOfLdht:[], //劳动合同
				choosedImagesPathsOfLdxy:[], //劳动协议
				header: {},
			};
		},
		created() {
		},
		methods:{
			confirmUpload(){
				let _this = this;
				_this.count = 0;
				let resourceParams = {
					userId: _this.nmgInfo.userId,
					deptId: _this.nmgInfo.deptId,
					updateBy: store.state.user.userInfo.userId,
					updateTime: new Date().getTime()
				}
				// 入场须知：2
				for (let i = 0; i < _this.choosedImagesPathsOfRcxz.length; i++) {
					let item = _this.choosedImagesPathsOfRcxz[i];
					let subUrl = item;
					_this.asyncUploadMethod(subUrl, i,'2');
				}
				// 合同：1
				for (let i = 0; i < _this.choosedImagesPathsOfLdht.length; i++) {
					let item = _this.choosedImagesPathsOfLdht[i];
					let subUrl = item;
					_this.asyncUploadMethod(subUrl, i,'1');
				}
			},
			asyncUploadMethod(url, i,resourcesType) {
				const _this = this;
				_this.header.Authorization = store.state.user.token;
				_this.header.contentType = "multipart/form-data";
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
					userId: _this.nmgInfo.userId,
					deptId: _this.nmgInfo.deptId,
					suffix: suffix,
					resources: fileInfo.fileName,
					resourcesType: resourcesType,
					updateBy: store.state.user.userInfo.userId,
					updateTime: new Date().getTime()
				};
				_this.sendRequestOfDefine('/system/resources',resourceParams,{}).then(({data})=>{
					_this.count++;
					console.log(_this.count)
					if(_this.count== _this.choosedImagesPathsOfRcxz.length+_this.choosedImagesPathsOfLdht.length){
						uni.showToast({
							title: "资料上传成功"
						});
						_this.$emit("closeuploadcomponents",false);
					}
				});
			},
			cacelUpload(){
				let _this = this;
				_this.$emit("closeuploadcomponents",false);
				_this.choosedImagesPathsOfRcxz = [];
				_this.choosedImagesPathsOfLdht = [];
				_this.choosedImagesPathsOfLdxy = [];
			},
			// 选择上传劳动合同
			choosedImagesOfLdht(){
				var _this = this;
				uni.chooseImage({
					// count: 1, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					// sourceType: ['album'], //从相册选择
					success: function(res) {
						for(let i=0; i<res.tempFilePaths.length; i++){
							_this.choosedImagesPathsOfLdht.push(res.tempFilePaths[i]);	
						}
					},
					fail: function(err){
						console.log(err);
					},
					complete: function(res){
						console.log(res)
					}
				});
			},
			// 选择上传劳动协议
			chooseImageOfLdxy(){
				var _this = this;
				uni.chooseImage({
					// count: 1, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					// sourceType: ['album'], //从相册选择
					success: function(res) {
						for(let i=0; i<res.tempFilePaths.length; i++){
							_this.choosedImagesPathsOfLdxy.push(res.tempFilePaths[i]);	
						}
						
					},
					fail: function(err){
						console.log(err);
					},
					complete: function(res){
						console.log(res)
					}
				});
			},
			
			// 选择上传入场须知
			chooseImage(flag){
				var _this = this;
				uni.chooseImage({
					// count: 1, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					// sourceType: ['album'], //从相册选择
					success: function(res) {
						for(let i=0; i<res.tempFilePaths.length; i++){
							_this.choosedImagesPathsOfRcxz.push(res.tempFilePaths[i]);	
						}
						
					},
					fail: function(err){
						console.log(err);
					},
					complete: function(res){
						console.log(res)
					}
				});
			},
			previewImages(current,imagesPaths){
				let _this = this;
				uni.previewImage({
					current: current,
					urls: imagesPaths,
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
			}
		}
	}
</script>

<style lang="scss" scoped>
	.uni-container{
		position: absolute;
		background: #f9f9f9;
		width: 95%;
		top: 10px;
	}
	.choose_image_container{
		display: flex;
		flex-direction: column;
		// border: 1px;
		// border: 1px solid #eee;
		border-radius: 5px;
		.title{
			margin: 10px 0;
			padding: 0 5px;
			border-left: 5px solid #54b4fe;
		}
		.img_common_container{
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			.click_upl{
				// height: 150rpx;
				width: 150rpx;
				display: flex;
				flex-direction: column;
				border: 1px solid #54b4fe;
				align-items: center;
				// padding: 10px;
				margin-bottom: 10px;
			}
		}
	}
	.image_item{
		width: 150rpx;
		height: 150rpx;
		margin-left: 15rpx;
		image{
			width: 100%;
			height: 100%;
		}
	}
	.btn_upl{
		margin-top: 40rpx;
		display: flex;
		.btn_confirm{
			background: #54b4fe;
			color: #fff;
			// font-size: 18px;
		}
		.btn_cancel{
			background: orange;
			color: #fff;
		}
		
	}
</style>

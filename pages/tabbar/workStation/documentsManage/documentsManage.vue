<template>
	<view class="common_notice_container">
		<view class="uni-container">
			<uni-forms ref="ggform" validateTrigger="bind" :rules="rules" @submit="submit">
				<uni-forms-item label="公告标题" class="icon-container" name="title" labelWidth="60">
					<input  @confirm="confirmForm('commonNoticeForm.title',$event.detail.value)" class="uni-input-border" type="text" placeholder="输入公告标题"
					 @blur="binddata('commonNoticeForm.title',$event.detail.value)" />
				</uni-forms-item>
				<uni-forms-item label="公告内容" class="icon-container" name="content" labelWidth="60">
					<textarea  class="uni-textarea-border"@confirm="confirmForm('commonNoticeForm.content',$event.detail.value)" @blur="binddata('commonNoticeForm.content',$event.detail.value)" 
					value="" placeholder="输入公告内容" />
				</uni-forms-item>
				<uni-forms-item label="图片附件" labelWidth="60">
					<view class="choose_image_container"  @click="chooseImage()">
						<uni-icons type="plusempty" color="#9e9e9e" size="40"></uni-icons>
						<text>点击上传</text>
					</view>			
				</uni-forms-item>
				<view class="image_container">
					<view class="image_item" v-for=" (item,index) in choosedImagesPaths" :key="index">
						<image class="define_image" :src="item" mode="" @click="previewImages(item)"></image>
					</view>	
				</view>
				<view class="uni-button-group btn_fefine">
					<button class="uni-button uni-button-full btn_default" type="default" :loading="loading" :disabled="loading" @click="submitForm">发布公告</button>
				</view>
			</uni-forms>
		</view>
	</view>
</template>

<script>
	import store from '@/store'
	export default {
		data() {
			return {
				loading:false,
				choosedImagesPaths:[], //图片选择数组
				commonNoticeForm:{
					title:'',
					content:'',
					userName:'',
					userId:'',
					publishTime:'',
					deptId:''
				},
				rules: {
					title: {
						rules: [{
								required: true,
								errorMessage: '请输入公告标题',
							},
							{
								minLength: 1,
								maxLength: 100,
								errorMessage: '公告标题长度须在{minLength}到{maxLength}个字符',
							}
						]
					},
					content: {
						rules: [{
								required: true,
								errorMessage: '请输入公告内容',
							},
							// {
							// 	minLength: 6,
							// 	errorMessage: '公告内容须大于{minLength}个字符',
							// }
						]
					}
				}
			};
		},
		created() {
			console.log(store.state.user.userInfo);
		},
		methods:{
			// 选择上传图片
			chooseImage(flag){
				var _this = this;
				uni.chooseImage({
					count: 1, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					// sourceType: ['album'], //从相册选择
					success: function(res) {
						_this.choosedImagesPaths.push(res.tempFilePaths[0]);
						console.log(_this.choosedImagesPaths)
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
					urls: _this.choosedImagesPaths,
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
				this.loading = true;
			},
			confirmForm(name, value) {
				this.binddata(name, value)
				this.submitForm()
			},
			submitForm() {
				this.$refs.form.submit()
			},
		}
	}
</script>

<style lang="scss" scoped>
	.choose_image_container{
		display: flex;
		align-items: center;
		border: 1px;
		border: 1px solid #eee;
		border-radius: 5px;
	}
	.image_container{
		display: flex;
		justify-content: space-around;
		flex-wrap: wrap;
		width: 100%;
		padding: 20px 0;
		.image_item{
			width: 300rpx;
			height: 300rpx;
			image{
				width: 100%;
				height: 100%;
			}
		}
	}
	.btn_fefine{
		position: fixed;
		bottom: 10px;
		width: 85%;
		.btn_default{
			background: #54b4fe;
			color: #fff;
			font-size: 18px;
		}
	}
</style>

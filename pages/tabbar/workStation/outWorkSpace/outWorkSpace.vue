<template>
	<view class="outWorkSpace_container">
		<uni-forms ref="form" class="form_outWorkSpace">
			<uni-forms-item label="姓名" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="输入姓名"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="性别" class="icon-container" name="userSex" labelWidth="100">
				<radio-group name="userSex">
					<label>
						<radio value="man" /><text>男</text>
					</label>
					<label>
						<radio value="woman" /><text>女</text>
					</label>
				</radio-group>
			</uni-forms-item>
			<uni-forms-item label="工号" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="输入工号"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="进场日期" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择进场日期"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="退场日期" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择进场日期"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="所在劳务队" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择所在劳务队"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="班组" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择所在班组"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="工种" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择工种"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="个人联系方式" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写个人联系方式"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>
			<uni-forms-item label="备注" name="username" labelWidth="100">
				<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写备注信息"
				 @blur="binddata('username',$event.detail.value)" />
			</uni-forms-item>			
			<!-- <uni-forms-item name="username" labelWidth="100">
				<text @click="openPopupOfDegreement">请点击阅读离场承诺书，并选择是否同意承诺书中所列内容</text>
				<uni-popup ref="popupOfDegreement" type="dialog">
					<uni-popup-dialog :content="contentOfOutDegreement" title="离场承诺书" cancelText="不同意" confirmText="同意" @close="closePopup" @confirm="confirm"></uni-popup-dialog>
				</uni-popup>
			</uni-forms-item> -->
			<uni-forms-item label="离场承诺书" name="username" labelWidth="100">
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
			<!-- <button form-type="submit">提交信息</button> -->
			<!-- <button form-type="reset">重置信息</button> -->
		</uni-forms>
		<button class="btn_define" type="primary" @click="nextToUploadCertifications">提交审核</button>
	</view>
</template>

<script>
	import uniPopup from '@/components/uni-popup/uni-popup.vue';
	import uniPopupDialog from '@/components/uni-popup/uni-popup-dialog.vue';
	export default {
		components: { uniPopup, uniPopupDialog },
		data() {
			return {
				choosedImagesPaths:[],
				contentOfOutDegreement:"本人承诺离场后不会做有损贵项目形象的所有事情;不会向贵项目发生恶意讨薪事件;、我若不能遵守以上承诺，愿意承担一切经济、法律责任。本人保证签名真实有效。"
			};
		},
		methods:{
			// 打开离场承诺书弹窗
			openPopupOfDegreement(){
				this.$refs.popupOfDegreement.open()
			},
			confirm(done,value){
				// 输入框的值
				if(value == 'true'){
					
				}
				console.log(value)
				// TODO 做一些其他的事情，手动执行 done 才会关闭对话框
				// ...
				done()
			},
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
			}
		}
	}
</script>

<style lang="scss" scoped>
	.image_container{
		display: flex;
		justify-content: space-around;
		flex-wrap: wrap;
		width: 100%;
		.image_item{
			width: 300rpx;
			height: 300rpx;
			image{
				width: 100%;
				height: 100%;
			}
		}
	}
	.choose_image_container{
		display: flex;
		align-items: center;
		border: 1px;
		border: 1px solid #eee;
		border-radius: 5px;
	}
	.outWorkSpace_container{
		position: relative;
		.btn_define{
			position: fixed;
			bottom: 0;
			left: 3%;
			width: 93%;
		}
	}
</style>

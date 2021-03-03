<template>
	<view class="common_container_info">
		<view class="personInfoContainer">
			<view class="title_container">基本信息：</view>
			<view class="base_info_contianer">
				<text>姓名：{{personInfo.nickName}}</text>
				<text>性别：{{personInfo.usersex=='0'?'男':'女'}}</text>
				<!-- <text>民族：{{personInfo.userNational}}</text>
				<text>婚姻状况：{{personInfo.marriage}}</text>
				<text>出生日期：{{personInfo.bornBirth}}</text>
				<text>年龄：{{personInfo.age}}</text> -->
				<!-- <text>所在劳务队：{{personInfo.dept.parentName}}</text>
				<text>所在班组：{{personInfo.dept.deptName}}</text> -->
				<!-- <text>工种：{{personInfo.workerType}}</text>
				<text>籍贯：{{personInfo.originCountry}}</text> -->
				<text>联系电话：{{personInfo.phonenumber}}</text>
				<!-- <text>个人身份证号：{{personInfo.IDNumber}}</text>
				<text>家庭住址：{{personInfo.familyAddress}}</text>
				<text>紧急联系人：{{personInfo.emergencyContactPerson}}</text>
				<text>紧急联系人电话：{{personInfo.emergencyContactPersonPhone}}</text> -->
			</view>
		</view>
		<view class="IDAttachmentInfo">
			<view class="title_container">身份证信息：</view>
			<view class="iamge_container">
				<view class="attachItemContainer" v-for="(item,index) in IDAttachmentsList">
					<image @click="previewImages(globalUrl+'/common/download/resource?resource='+item.resources,preViewArrayOfID)" class="tip_image" 
					:src="globalUrl+'/common/download/resource?resource='+item.resources" mode=""></image>
				</view>
			</view>
		</view>
		<view class="assignFilesAttachmentInfo">
			<view class="title_container">附件信息：</view>
			<view class="files_container">
				<!-- <view class="item_container" v-for="(item,index) in assignFilesAttachmentList" :key="index">
					<view class="">
						<view class="img_view" v-if="item.suffix == 'pdf'">
							<image src="../../static/define-icon/class_1.png"></image>
							<text>xxxxx进场须知.txt</text>
						</view>
						<view class="img_view" v-if="item.suffix == 'doc' || item.suffix == 'docx' ">
							<image src="../../static/define-icon/class_2.png"></image>
							<text>xxxxx进场须知.txt</text>
						</view>
						<view class="img_view" v-if="item.suffix == 'xls' || item.suffix == 'xlsx' ">
							<image src="../../static/define-icon/class_3.png"></image>
							<text>xxxxx进场须知.txt</text>
						</view>
						<view class="img_view" v-if="item.suffix == 'ppt' || item.suffix == 'pptx' ">
							<image src="../../static/define-icon/class_5.png"></image>
							<text>xxxxx进场须知.txt</text>
						</view>
						<view class="img_view" v-if="item.suffix == 'txt'">
							<image src="../../static/define-icon/class_4.png"></image>
							<text>xxxxx进场须知.txt</text>
						</view>
						<view class="img_view"  v-if="item.suffix == 'zip' || item.suffix == 'rar'">
							<image src="../../static/define-icon/class_6.png"></image>
							<text>xxxxx进场须知.txt</text>
						</view>
					</view>
					<view class="image_attachment"  v-if="item.suffix == 'png' || item.suffix == 'jpg'">
						<image :src="globalUrl+'/common/download/resource?resource='+item.resources"></image>
						<text>xxxxx进场须知.txt</text>
					</view>
				</view> -->
				<!-- 目前只可能有图片，不考虑 -->
				<view class="image_attachment" v-for="(item,index) in assignFilesAttachmentList" :key="index" >
					<image @click="previewImages(globalUrl+'/common/download/resource?resource='+item.resources,preViewArrayOfLdht)" 
					:src="globalUrl+'/common/download/resource?resource='+item.resources"></image>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		props:{
			personInfo:{
				type: Object,
				default: function() {
					return {}
				}
			},
			IDAttachmentsList:{
				type: Array,
				default:function(){
					return [];//身份证正反面数组
				}
			},
			assignFilesAttachmentList:{
				type: Array,
				default:function(){
					return [];//劳动合同附件数组
				}
			}
		},
		watch:{
			personInfo: {
			  deep: true,  // 深度监听
			  handler(newVal,oldVal) {
				 console.log(newVal,oldVal)
			  }
			},
			IDAttachmentsList: {
			  deep: true,  // 深度监听
			  handler(newVal,oldVal) {
				  this.preViewArrayOfID = [];
				for(let i=0; i<newVal.length;i++){
					this.preViewArrayOfID.push(this.globalUrl+'/common/download/resource?resource='+newVal[i].resources)
				}
				console.log(newVal,oldVal)
			  }
			},
			assignFilesAttachmentList: {
			  deep: true,  // 深度监听
			  handler(newVal,oldVal) {
				  this.preViewArrayOfLdht=[];
				  for(let i=0; i<newVal.length;i++){
				  	this.preViewArrayOfLdht.push(this.globalUrl+'/common/download/resource?resource='+newVal[i].resources)
				  }
				 console.log(newVal,oldVal)
			  }
			}
		},
		created() {
			let _this = this;
			_this.pushPreviewData();
		},
		data() {
			return {
				globalUrl:store.state.globalUrl,
				preViewArrayOfID:[],
				preViewArrayOfLdht:[]
			};
		},
		methods:{
			pushPreviewData(){
				let _this = this;
				_this.preViewArrayOfID = [];
				_this.preViewArrayOfLdht = [];
				for(let i=0; i<_this.IDAttachmentsList.length;i++){
					_this.preViewArrayOfID.push(_this.globalUrl+'/common/download/resource?resource='+_this.IDAttachmentsList[i].resources)
				}
				for(let i=0; i<_this.assignFilesAttachmentList.length;i++){
					_this.preViewArrayOfLdht.push(_this.globalUrl+'/common/download/resource?resource='+_this.assignFilesAttachmentList[i].resources)
				}
			},
			previewImages(current,imagesPathsArray){
				let _this = this;
				uni.previewImage({
					current: current,
					urls: imagesPathsArray,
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
	.common_container_info{
		margin-bottom: 60rpx;
	}
	.title_container{
		margin: 20rpx 0;
		padding: 0 5px;
		border-left: 5px solid #199ed8;
		border-radius: 3px;
		font-weight: bold;
		color: #525252;
	}
	.base_info_contianer{
		display: flex;
		flex-direction: column;
		color: #676869;
		padding: 0 20rpx;
		text{
			padding: 3px 0;
		}
	}
	.iamge_container{
		display: flex;
		padding: 20rpx;
		.attachItemContainer{
			width: 43%;
			height: 250rpx;
			.tip_image{
				width: 100%;
				height: 100%;
			}
		}
		.attachItemContainer:first-child{
			margin-right: 40rpx;
		}
	}
	.files_container{
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		width: 100%;
		padding: 20rpx;
		.image_attachment{
			width: 160rpx;
			height: 160rpx;
			margin-bottom: 10px;
			// margin-left: 10px;
			image{
				width: 100%;
				height: 100%;
			}
		}
		.item_container{
			width: 100%;
		}
		.img_view{
			display: flex;
			flex-direction: row;
			align-items: center;
			margin-bottom: 20rpx;
			color: #525252;
			image{
				width: 65rpx;
				height: 65rpx;
				margin-right: 30rpx;
			}
		}
	}
</style>

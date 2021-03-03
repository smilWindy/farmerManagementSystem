<template>
	<view class="main_container">
		<view class="common_notice">
			<text class="icon_title">公告</text>
			<view class="uni-margin-wrap">
				<!-- <view class="swiper-item uni-bg-red"  v-for="(item,index) in swiperList" :key="index">
					<rich-text :nodes=""></rich-text>
					 <rich-text :nodes="item.noticeContent"></rich-text>
					 <rich-text :nodes="item.noticeContent"></rich-text>
				</view> -->
				<swiper class="swiper" circular :indicator-dots="swiperParams.indicatorDots" :autoplay="swiperParams.autoplay" :interval="swiperParams.interval" :duration="swiperParams.duration">
					<swiper-item v-for="(item,index) in swiperList" :key="index" @click="seeNoticeDetails(item)">
						<view class="swiper-item uni-bg-red text_rich_container">
							 <rich-text :nodes="item.noticeContentNodes"></rich-text>
						</view>
					</swiper-item>
				</swiper>
			</view>
		</view>
		<view class="operation_container">
			<text class="icon_title">智能工作台</text>
			<view class="smart_work_station">
				<view v-if="role.roleKey == 'nmg'" class="item" @click="enterWorkspace">
					<text class="iconfont">&#xe614;</text>
					<text class="item_font">进场</text>
				</view>
				<view v-if="role.roleKey == 'nmg'" class="item" @click="outWorkspace">
					<text class="iconfont">&#xe614;</text>
					<text class="item_font">退场</text>
				</view>
				
				<view v-if="role.roleKey == 'nmg'" class="item" @click="workAttendence">
					<text class="iconfont">&#xe614;</text>
					<text class="item_font">考勤打卡</text>
				</view>
				<!-- <view class="item" @click="askForLeave">
					<text class="iconfont">&#xe656;</text>
					<text class="item_font">请假</text>
				</view>
				<view class="item" @click="overWork">
					<text class="iconfont font_even">&#xe68f;</text>
					<text class="item_font">加班</text>
				</view> -->
				<view v-if="role.roleKey == 'xmb' || role.roleKey == 'sgd' " class="item" @click="oaApproval">
					<text class="iconfont font_even">&#xe691;</text>
					<text class="item_font">我的审批</text>
				</view>
				<view v-if="role.roleKey == 'xmb' || role.roleKey == 'sgd' || role.roleKey == 'nmg'" class="item" @click="askForApprovalByMe">
					<text class="iconfont font_even">&#xe691;</text>
					<text class="item_font">我发起的审批</text>
				</view>
				<view v-if="role.roleKey == 'xmb'" class="item" @click="documentsManagement">
					<text class="iconfont">&#xe656;</text>
					<text class="item_font">公告发布</text>
				</view>
				<!-- <view v-if="role.roleKey == 'xmb' || role.roleKey == 'sgd'" class="item" @click="salaryCalculate">
					<text class="iconfont">&#xe656;</text>
					<text class="item_font">工资结算</text>
				</view> -->
			</view>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	import htmlParser from '@/common/html-parser'
	export default {
		data() {
			return {
				roles: store.state.user.roles,
				role: null,
				userId: store.state.user.userInfo.userId,
				deptId: store.state.user.userInfo.deptId,
				swiperParams:{
					indicatorDots: true,
					autoplay: true,
					interval: 3000,
					duration: 500
				},
				userInfo:{
					userID:"",
					userOrg:"",
				},
				swiperList:[],
			}
		},
		onLoad:function(){
			this.role = this.$getRole(this.roles);
		},
		created() {
			this.role = this.$getRole(this.roles);
			this.selectSwiperList()
		},
		methods: {
			// 查看公告详情
			seeNoticeDetails(item){
				setTimeout(()=>{
					uni.$emit('noticedetails',item);
				},50);
				
				uni.navigateTo({
					url: './documentsManage/commonNoticeDetailInfo',
					success: res => {
						
					},
					fail: (err) => {
						console.log(err)
					},
					complete: () => {}
				});
			},
			// 查询轮播图列表
			selectSwiperList(){
				let _this = this;
				let params = {
					status:'0'
				}
				_this.sendRequestOfDefine('/system/notice/list',params,{},'GET').then(({data})=>{
					console.log(data);
					if(data.code == 200){
						_this.swiperList = data.rows;
						for(let i=0; i<data.rows.length;i++){
							if(data.rows[i]){
								// let content = data.rows[i].noticeContent.replace(/<p>/g,"<span>").replace(/\<\/P\>/g,"</span>");
								let firstImagestr = data.rows[i].noticeContent.substring(data.rows[i].noticeContent.indexOf('<img'),data.rows[i].noticeContent.indexOf(">",data.rows[i].noticeContent.indexOf('<img'))+1);
			
								data.rows[i].noticeContentNodes = htmlParser(firstImagestr);
							}
						}
					}
				});
			},
			// 我发起的审批
			askForApprovalByMe(){
				uni.navigateTo({
					url: './askForApprovalByMe/askForApprovalByMe',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			// 农名工资料管理
			documentsManagement(){
				uni.navigateTo({
					url: './documentsManage/documentsManage',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			// 进场
			enterWorkspace(){
				console.log("进场")
				uni.navigateTo({
					url: '../../enterProject/enterProject',
					success: res => {},
					fail: (err) => {
						console.log(err)
					},
					complete: () => {}
				});
			},
			// 退场
			outWorkspace(){
				console.log("农名工退场");
				uni.navigateTo({
					url: './outWorkSpace/outWorkSpace',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			// 考勤打卡
			workAttendence(){
				console.log("1111");
				uni.navigateTo({
					url: 'workAttendence/workAttendence',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			oaApproval(){
				uni.navigateTo({
					url: 'oAApproval/oAApproval',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			askForLeave(){
				uni.navigateTo({
					url: 'askForLeave/askForLeave',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			overWork(){
				uni.navigateTo({
					url: 'overWork/overWork',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			}
			
		}
	}
</script>

<style lang="scss" scoped>
	.operation_container{
		margin-top: 20px;
		width: 100%;
	}
	.icon_title{
		display: block;
		// padding: 10px 0;
		margin-bottom: 10px;
		font-size: $uni-font-size-paragraph;
		color: $uni-color-subtitle;
	}
	.main_container{
		padding: 10px;
	}
	.title_info{
		margin: 0 0 10px;
		color: $define_color_icon;
		font-size: $uni-font-size-paragraph;
	}
	.common_notice{
		height: 400rpx;
		padding-bottom: 30px;
		margin-bottom: 30px;
		.uni-margin-wrap{
			height: 100%;
			border-radius: 10px;
		}
		.swiper{
			height: 100%;
			border-radius: 10px;
		}
		.swiper-item {
			// background-color: #75b1cc;
			display: block;
			height: 400rpx;
			line-height: 400rpx;
			text-align: center;
			border-radius: 10px;
			.text_rich_container{
				width: 100%;
				height: 100%;
				rich-text{
					width: 100%;
					height: 100%;
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					overflow: hidden;
					div{
						width: 100%;
						height: 100%;
						display: flex;
						flex-direction: row;
						flex-wrap: wrap;
						overflow: hidden;
					}
				}
			}
		}	
	}
	.smart_work_station{
		display: flex;
		flex-wrap: wrap;
		flex-direction: row;
		align-content: center;
		width: 100%;
		.item{
			width: 25%;
			padding: 10px 0;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-content: center;
			align-items: center;
			text-align: center;
			.iconfont{
				font-size: 20px;
				color: #fff;
				background-color: #54b4fe;
				padding: 10px;
				font-size: 27px;
				border-radius: 18px;
			}
			.font_even{
				background-color: #fcc015;
			}
			.item_font{
				padding-top: 5px;
				color: $define_color_icon;
				font-size: $uni_font_size_icon;
			}
		}
	}
</style>

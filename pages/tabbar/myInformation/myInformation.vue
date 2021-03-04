<template>
	<view>
		<view class="my_info_container">
			<view class="parent_container">
				<view class="detail_info">
					<image src="../../../static/define-icon/default_head.png" mode=""></image>
				</view>
				<view class="person_info">
					<text class="strengthen_item">{{userInfo.nickName}} | {{userInfo.userName}}</text>
					<!-- <text class="strengthen_item">{{workerInfo.workerDivision}}</text> -->
					<text>所属项目部：{{userInfo.deptId}}</text>
					<text>所在公司名称：{{userInfo.phonenumber}}</text>
				</view>
			</view>
		</view>
		<view class="option_item_container">
			<uni-list>
				<uni-list-item class="item_font" thumb="/static/define-icon/kaoqinguanlix.png" 
					title="我的考勤" note="" clickable  @click="myAttendence" link></uni-list-item>
				<uni-list-item class="item_font" thumb="/static/define-icon/leasing_cloud.png" 
					title="我的工资条" note="" clickable  @click="mySalary" link></uni-list-item>
				<uni-list-item class="item_font" thumb="/static/define-icon/hetong_union1.png" 
					title="我的劳动合同" note="" clickable  @click="myContract" link></uni-list-item>
				<!-- <uni-list-item title="我的审批" note="" clickable  @click="onClick" link></uni-list-item> -->
			</uni-list>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		data() {
			return {
				userInfo: store.state.user.userInfo,
				workerInfo:{
					workerDivision: "水泥工", // 工种
					userName: "张三",
					projectName: "某某项目部",
					companyName: "xxxx劳务公司"
				}
			}
		},
		methods: {
			myAttendence(){
				uni.navigateTo({
					url: './myAttendence/myAttendence',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			mySalary(){
				console.log("11111")
				uni.navigateTo({
					url: './mySalary/mySalary',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			myContract(){
				uni.navigateTo({
					url: './myContract/myContract',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.my_info_container{
		display: flex;
		justify-content: center;
		text-align: center;
		padding: 50px 0 0;
		width: 100%;
		background: #eee;
		border-radius: 0 0 80% 100%/50%;
		margin-bottom: 25px;
		background: linear-gradient(to left,#54b4fe,#239fff);
		box-shadow: 1px 5px 25px rgba(6,114,220,0.35);
		.parent_container{
			position: relative;
			margin: 30px 20px 0;
			background: #fff;
			display: -webkit-box;
			display: -webkit-flex;
			display: flex;
			padding-top: 30px;
			-webkit-border-radius: 5px;
			border-radius: 5px;
			width: 100%;
			border-bottom: 3px solid #0c87de;
			.detail_info{
				position: absolute;
				top: -40px;
				left: 50%;
				margin-left: -35px;
				height: 70px;
				width: 70px;
				background: #fff;
				border-radius: 70px;
				padding: 10px;
				border: 1px solid #eee;
				image{
					width: 100%;
					height: 100%;
				}
			}
			.person_info{
				width: 100%;
				padding: 40px 0 10px;
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-content: center;
				align-items: center;
				color: #0c87de;
				text{
					padding-bottom: 10px;
				}
				.strengthen_item{
					font-weight: bold;
					font-size: 20px;
				}
				
			}
		}
		.item_font{
			color: $define_color_icon;
			// font-size: $uni_font_size_icon;
		}
	}
</style>

<template>
	<view class="attend_common_container">
		<view class="header_container">
			<picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
				<view>{{date}}</view>
			</picker>
			<uni-icons type="arrowdown" size="20" class="icon_arrowdown"></uni-icons>
		</view>
		<view class="attendence_container">
			<view v-if="isClickWork" class="tip_container">
				<text class="tip_title">上班已打卡</text>
				<view class="tip_info">
					<text>打卡时间：</text><text>{{workClickTime}}</text>
				</view>
			</view>
			<view class="tip_container">
				<view class="">
					<text class="tip_title">下班</text>
					<view class="tip_info">
						<text>未打卡</text>
					</view>
				</view>
				<view v-if="isClickDown" class="">
					<text class="tip_title">下班已打卡</text>
					<view class="tip_info">
						<text>打卡时间：</text><text>{{afterWorkClickTime}}</text>
					</view>
				</view>
			</view>
		</view>
		<view class="clock_in_container">
			<view class="click_attendence" @click="clickChangeStatus">
				<text class="click_title">{{clickTip}}</text>
				<text class="click_time">{{currentTime}}</text>
			</view>
			<view class="location_container" @click="getCurrentLocation">
				<text>所处范围：</text>
				<text>{{currentLocation}}</text>
			</view>
		</view>
	</view>
</template>

<script>
	let mapSearch = weex.requireModule('mapSearch')
	export default {
		data() {
			const currentDate = this.getDate({
				format: true
			})
			return {
				date: currentDate,
				clickTip: "下班打卡",
				isClickWork: true, // 是否上班打卡
				isClickDown: false, // 是否下班打卡
				currentLocation: "" ,// 当前所处位置
				currentTime: '', // 当前时间
				workClickTime: '', // 上班打卡时间
				afterWorkClickTime: '', // 下班打卡时间
			}
		},
		computed: {
			startDate() {
				return this.getDate('start');
			},
			endDate() {
				return this.getDate('end');
			}
		},
		created(){
			setInterval(this.dynamicCurrentTime,1000);
			this.getCurrentLocation();
		},
		methods: {
			// 获取当前所处位置
			getCurrentLocation(){
				let _this = this;
				console.log("获取当前定位")
				uni.getLocation({
				    // type: 'wgs84',
					type: 'gcj02', //<map> 组件默认为国测局坐标，调用 uni.getLocation 返回结果传递给 <map> 组件时，需指定 type 为 gcj02。
					geocode: 'true',
				    success: function (res) {
						console.log(res)
				        console.log('当前位置的经度：' + res.longitude);
				        console.log('当前位置的纬度：' + res.latitude);
						_this.reverseGeocode(res.latitude,res.longitude);
				    }
				});
			},
			// 将坐标位置转换为中文地址
			reverseGeocode(latitude,longitude) {
				let _this = this;
				mapSearch.reverseGeocode({  
					point: {  
						latitude: latitude,  
						longitude: longitude  
					}  
				}, ret => {
					_this.currentLocation = ret.address;
					console.log(JSON.stringify(ret));  
					// uni.showModal({  
					// 	content: JSON.stringify(ret)  
					// })  
				})  
			}, 
			// 上下班打卡
			clickChangeStatus(){
				
			},
			
			dynamicCurrentTime(){
				let time = new Date();
				this.currentTime = (time.getHours() > 9 ? time.getHours():'0'+time.getHours()) 
				+ ":" + 
				(time.getMinutes() > 9 ? time.getMinutes(): '0'+time.getMinutes()) 
				+ ":" + 
				(time.getSeconds() > 9 ? time.getSeconds(): '0' + time.getSeconds());
			},
			bindDateChange: function(e) {
				this.date = e.target.value
			},
			getDate(type) {
				const date = new Date();
				let year = date.getFullYear();
				let month = date.getMonth() + 1;
				let day = date.getDate();
	
				if (type === 'start') {
					year = year - 60;
				} else if (type === 'end') {
					year = year + 2;
				}
				month = month > 9 ? month : '0' + month;;
				day = day > 9 ? day : '0' + day;
				return `${year}-${month}-${day}`;
			}
		}
	}
</script>

<style lang="scss" scoped>
	page{
		background-color: #f9f9f9;
	}
	.attend_common_container{
		padding: 10px;
		height: 100%;
	}
	.header_container{
		background-color: #fff;
		border-radius: 5px;
		padding: 10px;
		display: flex;
		flex-direction: row;
		justify-content: flex-end;
		.icon_arrowdown{
			color: rgb(154,154,154);
			font-size: 20px;
			margin-left: 10px;
		}
	}
	.attendence_container{
		background-color: #fff;
		margin-top: 10px;
		padding: 10px;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		border-top-left-radius: 10px;
		border-top-right-radius: 10px;
		.tip_container{
			padding: 10px;
			background: #eee;
			border-radius: 5px;
			flex: 1;
			.tip_title{
				color: #353535;
			}
			.tip_info{
				font-size: 14px;
				color: #888;
				padding-top: 5px;
			}
		}
		.tip_container:first-child{
			margin-right: 10px;
		}
	}
	.clock_in_container{
		padding: 10px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		align-content: center;
		padding-top: 160rpx;
		padding-bottom: 190rpx;
		background: #fff;
		border-bottom-left-radius: 10px;
		border-bottom-right-radius: 10px;
		.click_attendence{
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			background: linear-gradient(to left,#54b4fe,#239fff);
			height: 400rpx;
			width: 400rpx;
			border-radius: 50%;
			.click_title{
				font-size: 48rpx;
				color: #fff;
			}
			.click_time{
				padding-top: 10px;
				color: #f3eded;
				font-size: 19px;
			}
		}
		.location_container{
			padding-top: 20px;
			color: #888;
		}
	}
</style>

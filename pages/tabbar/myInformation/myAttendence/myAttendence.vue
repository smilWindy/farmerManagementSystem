<template>
	<view class="my_attendence_container">
		<view class="filter_container">
			<uni-title title="按月查看"></uni-title>
			<picker mode="date" :value="selectMonth" fields="month" @change="bindDateChange">
				<view>{{selectMonth}}</view>
			</picker>
			<uni-icons type="arrowdown" size="20" class="icon_arrowdown"></uni-icons>
		</view>
		<view class="collapse_container">
			<view v-for="(item, index) in list" :key="index">
				<!-- <uni-section :title="item.name" type="line"></uni-section> -->
				<uni-collapse ref="add" class="collapse_dfn" @change="change">
					<text class="right_text">{{item.totalInfo}}</text>
					<uni-collapse-item v-for="(sub, key) in item.data" :key="key" :open="sub.open" :show-animation="sub.showAnimation" :disabled="sub.disabled" :title="sub.subName">
						<uni-list>
							<uni-list-item v-for="(listItem, key1) in sub.content" :key="key1 + Math.random()" class="item_font" 
								:title="listItem.title" :rightText="listItem.rightText" note="" >
							</uni-list-item>
						</uni-list>
					</uni-collapse-item>
				</uni-collapse>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		components: {},
		data() {
			const currentDate = this.getDate({
				format: true
			})
			const listData = [
				{
					totalInfo: '10小时',
					data: [{
						type: true,
						subName: '平均工时',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12(星期二)',
								rightText: '10小时'
							},
							{
								title: '2020-01-13(星期三)',
								rightText: '10小时'
							},
							{
								title: '2020-01-14(星期四)',
								rightText: '10小时'
							},
							{
								title: '2020-01-15(星期五)',
								rightText: '10小时'
							}
							
						]
					}]
				},
				{
					totalInfo: '4天',
					data: [{
						type: true,
						subName: '出勤天数',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12(星期二)',
								rightText: '1天'
							},
							{
								title: '2020-01-13(星期三)',
								rightText: '1天'
							},
							{
								title: '2020-01-14(星期四)',
								rightText: '1天'
							},
							{
								title: '2020-01-15(星期五)',
								rightText: '1天'
							}
							
						]
					}]
				},
				{
					totalInfo: '2天',
					data: [{
						type: true,
						subName: '休息天数',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12(星期二)',
								rightText: '1天'
							},
							{
								title: '2020-01-13(星期三)',
								rightText: '1天'
							}
						]
					}]
				},
				{
					totalInfo: '20小时',
					data: [{
						type: true,
						subName: '加班',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12 13：00 至 2020-01-12 17：00',
								rightText: '10小时'
							},
							{
								title: '2020-01-12 13：00 至 2020-01-12 17：00',
								rightText: '10小时'
							},
						]
					}]
				},
				{
					totalInfo: '4次',
					data: [{
						type: true,
						subName: '迟到',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12(星期二)',
								rightText: '打卡时间：10：00'
							},
							{
								title: '2020-01-13(星期三)',
								rightText: '打卡时间：10：00'
							},
							{
								title: '2020-01-14(星期四)',
								rightText: '打卡时间：10：00'
							},
							{
								title: '2020-01-15(星期五)',
								rightText: '打卡时间：10：00'
							}
							
						]
					}]
				},
				{
					totalInfo: '1次',
					data: [{
						type: true,
						subName: '早退',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12(星期二)',
								rightText: '打卡时间：16：00'
							}
						]
					}]
				},
				{
					totalInfo: '20小时',
					data: [{
						type: true,
						subName: '请假',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12 13：00 至 2020-01-12 17：00',
								rightText: '4小时'
							},
							{
								title: '2020-01-12 13：00 至 2020-01-12 17：00',
								rightText: '4小时'
							},
							{
								title: '2020-01-12 13：00 至 2020-01-12 17：00',
								rightText: '4小时'
							},
							{
								title: '2020-01-12 13：00 至 2020-01-12 17：00',
								rightText: '4小时'
							}
							
						]
					}]
				},
				{
					totalInfo: '2次',
					data: [{
						type: true,
						subName: '缺卡',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12 8：00',
								rightText: '1次'
							},
							{
								title: '2020-01-12 8：00',
								rightText: '1次'
							},
							{
								title: '2020-01-12 8：00',
								rightText: '1次'
							},
							{
								title: '2020-01-12 8：00',
								rightText: '1次'
							}
						]
					}]
				},
				{
					totalInfo: '2天',
					data: [{
						type: true,
						subName: '旷工',
						showAnimation: true,
						content: [
							{
								title: '2020-01-12 8：00',
								rightText: '1天'
							},
							{
								title: '2020-01-12 8：00',
								rightText: '1天'
							}
						]
					}]
				}
			]
			return {
				list: listData,
				selectMonth: currentDate
			}
		},
		methods: {
			bindDateChange: function(e) {
				this.selectMonth = e.target.value
			},
			change(e) {},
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
				return `${year}-${month}`;
			}
		}
	}
</script>

<style lang="scss">
	@charset "UTF-8";
	page{
		background-color: #f9f9f9;
	}
	.my_attendence_container{
		padding: 10px;
	}
	.filter_container{
		padding: 10px;
		background-color: #fff;
		display: flex;
		flex-direction: row;
		align-items: center;
		margin-bottom: 10px;
		border-radius: 5px;
		.icon_arrowdown{
			color: rgb(154,154,154);
			font-size: 20px;
			margin-left: 10px;
		}
	}
	.collapse_container{
		border-radius: 5px;
	}
	
	.collapse_dfn{
		position: relative;
		.right_text{
			position: absolute;
			right: 10%;
			top: 14px;
		}
	}

	/* 头条小程序组件内不能引入字体 */
	/* #ifdef MP-TOUTIAO */
	@font-face {
		font-family: uniicons;
		font-weight: normal;
		font-style: normal;
		src: url("~@/static/uni.ttf") format("truetype");
	}

	/* #endif */
	/* #ifndef APP-NVUE */
	page {
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		background-color: #f9f9f9;
		min-height: 100%;
		height: auto;
	}

	view {
		font-size: 14px;
		line-height: inherit;
	}

	.example {
		padding: 0 15px 15px;
	}

	.example-info {
		padding: 15px;
		color: #3b4144;
		background: #ffffff;
	}

	.example-body {
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: row;
		flex-wrap: wrap;
		justify-content: center;
		padding: 0;
		font-size: 14px;
		background-color: #ffffff;
	}

	/* #endif */
	.example {
		padding: 0 15px;
	}

	.example-info {
		/* #ifndef APP-NVUE */
		display: block;
		/* #endif */
		padding: 15px;
		color: #3b4144;
		background-color: #ffffff;
		font-size: 14px;
		line-height: 20px;
	}

	.example-info-text {
		font-size: 14px;
		line-height: 20px;
		color: #3b4144;
	}

	.example-body {
		flex-direction: column;
		padding: 15px;
		background-color: #ffffff;
	}

	.word-btn-white {
		font-size: 18px;
		color: #FFFFFF;
	}

	.word-btn {
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: row;
		align-items: center;
		justify-content: center;
		border-radius: 6px;
		height: 48px;
		margin: 15px;
		background-color: #007AFF;
	}

	.word-btn--hover {
		background-color: #4ca2ff;
	}

	.example-body {
		flex-direction: column;
		flex: 1;
	}

	.content {
		padding: 15px;
		font-size: 14px;
		line-height: 20px;
		background-color: #f9f9f9;
		color: #666;
	}

	.button {
		font-size: 26rpx;
		line-height: 90rpx;
	}
</style>
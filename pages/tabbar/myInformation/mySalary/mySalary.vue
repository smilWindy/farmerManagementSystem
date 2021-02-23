<template>
	<view class="salary_container">
		<view class="filter_container">
			<uni-title title="按年查看"></uni-title>
			<picker mode="date" :value="selectYear" fields="year" @change="bindDateChange">
				<view>{{selectYear}}</view>
			</picker>
			<uni-icons type="arrowdown" size="20" class="icon_arrowdown"></uni-icons>
		</view>
		<view class="">
			<uni-list>
				<uni-list-item v-for="(listItem, key1) in salaryList" :key="key1 + Math.random()"  :title="listItem.title" :rightText="listItem.rightText" note="点击可查看工资详情" 
					thumb="https://img-cdn-qiniu.dcloud.net.cn/new-page/uni.png" clickable showArrow @click="clickToSalaryDetails($event)"></uni-list-item>
			</uni-list>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			const currenYear = this.getDate({
				format: true
			})
			return {
				selectYear: currenYear,
				salaryList: [
					{
						title: '2020年3月',
						rightText: '12500元'
					},
					{
						title: '2020年4月',
						rightText: '12500元'
					},
					{
						title: '2020年5月',
						rightText: '12500元'
					}
				]
				
			}
		},
		methods: {
			// 跳转到工资详情页
			clickToSalaryDetails(e){
				uni.navigateTo({
					url: './salaryDetails/salaryDetails',
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			bindDateChange: function(e) {
				this.selectYear = e.target.value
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
				return `${year}`;
			}
		}
	}
</script>

<style lang="scss">
	page{
		background-color: #f9f9f9;
	}
	.salary_container{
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
	.collapse_dfn{
		position: relative;
		.right_text{
			position: absolute;
			right: 10%;
			top: 14px;
		}
	}

</style>

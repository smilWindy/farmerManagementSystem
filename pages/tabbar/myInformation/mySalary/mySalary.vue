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
				<uni-list-item v-for="(listItem, key1) in salaryList" :key="key1 + Math.random()"  :title="listItem.createTime" :rightText="listItem.netPayment+'元'" note="点击可查看工资详情"
					thumb="https://img-cdn-qiniu.dcloud.net.cn/new-page/uni.png" clickable showArrow @click="clickToSalaryDetails(listItem)"></uni-list-item>
			</uni-list>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		data() {
			const currenYear = this.getDate({
				format: true
			})
			return {
				selectYear: currenYear,
				salaryList:[],
				
			}
		},
		created(){
			this.selectSalaryList();
		},
		methods: {
			//查询工资条list
			selectSalaryList(){
				let _this = this;
				let params = {
					userId:store.state.user.userInfo.userId,
					status:'0',
					salaryReleaseTime: _this.selectYear
				}
				_this.sendRequestOfDefine('/system/salary/list',params,{},"GET").then(({data})=>{
					console.log(data);
					if(data.code == 200){
						_this.salaryList = data.rows;
					}

				})
			},
			// 跳转到工资详情页
			clickToSalaryDetails(salaryId){
				uni.navigateTo({
					url: './salaryDetails/salaryDetails?salaryId='+listItem.salaryId,
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			bindDateChange: function(e) {
				this.selectYear = e.target.value;
				this.selectSalaryList();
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

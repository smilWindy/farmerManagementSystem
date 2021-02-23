<template>
	<view class="salary_details_container">
		<view class="salary_details">
			<uni-section title="工资合计" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="应发工资" rightText="16000"></uni-list-item>
				<uni-list-item title="实发工资" rightText="12500"></uni-list-item>
			</uni-list>
		</view>
		<view class="salary_details">
			<uni-section title="基础工资详情" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="岗位工资" rightText="3000"></uni-list-item>
				<uni-list-item title="绩效工资" rightText="3000"></uni-list-item>
				<uni-list-item title="加班工资" rightText="3000"></uni-list-item>
				<uni-list-item title="资历工资" rightText="3000"></uni-list-item>
				<uni-list-item title="年度绩效工资" rightText="3000"></uni-list-item>
				<uni-list-item title="其他补发" rightText="1000"></uni-list-item>
				<uni-list-item title="税前应发工资合计" rightText="16000"></uni-list-item>
			</uni-list>
		</view>
		<view class="salary_details">
			<uni-section title="公司代扣代缴详情" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="公积金个人缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="养老保险个人缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="医疗保险个人缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="工伤保险个人缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="失业保险个人缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="生育保险个人缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="个人所得税" rightText="500"></uni-list-item>
				<uni-list-item title="公司代扣代缴合计" rightText="3500"></uni-list-item>
			</uni-list>
		</view>
		<view class="salary_details">
			<uni-section title="公司缴纳详情" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="公积金公司缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="养老保险公司缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="医疗保险公司缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="工伤保险公司缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="失业保险公司缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="生育保险公司缴纳" rightText="500"></uni-list-item>
				<uni-list-item title="公司缴纳合计" rightText="3500"></uni-list-item>
			</uni-list>
		</view>
		<view class="confirm_salary">
			<button type="default">工资条确认</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			
		}
	}
</script>

<style lang="scss">
	.salary_details_container{
		position: relative;
		.selection_define{
			background-color: rgba(84,180,254,0.14);
		}
		.confirm_salary{
			position: fixed;
			bottom: 10px;
			left: 39%;
			background: #54b4fe;
			border-radius: 10px;
			button{
				color: #fff;
				background: #54b4fe;
				font-size: 28rpx;
			}
		}
	}

</style>

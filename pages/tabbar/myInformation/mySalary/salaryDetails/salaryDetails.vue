<template>
	<view class="salary_details_container">
		<view class="salary_details">
			<uni-section title="工资合计" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="应发工资" :rightText="salaryDetail.wagesPayable+'元'"></uni-list-item>
				<uni-list-item title="实发工资" :rightText="salaryDetail.netPayment+'元'"></uni-list-item>
			</uni-list>
		</view>
		<view class="salary_details">
			<uni-section title="基础工资详情" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="岗位工资" :rightText="salaryDetail.positionSalary+'元'"></uni-list-item>
				<uni-list-item title="绩效工资" :rightText="salaryDetail.meritPay+'元'"></uni-list-item>
				<uni-list-item title="加班工资" :rightText="salaryDetail.overworkSalary+'元'"></uni-list-item>
				<uni-list-item title="资历工资" :rightText="salaryDetail.qualificationSalary+'元'"></uni-list-item>
				<uni-list-item title="年度绩效工资" :rightText="salaryDetail.annualMeritPay+'元'"></uni-list-item>
<!--				<uni-list-item title="其他补发" :rightText="salaryDetail.wagesPayable+'元'"></uni-list-item>-->
<!--				<uni-list-item title="税前应发工资合计" :rightText="salaryDetail.wagesPayable+'元'"></uni-list-item>-->
			</uni-list>
		</view>
		<view class="salary_details">
			<uni-section title="公司代扣代缴详情" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="公积金个人缴纳" :rightText="salaryDetail.pensionPersonal+'元'"></uni-list-item>
				<uni-list-item title="养老保险个人缴纳" :rightText="salaryDetail.endowmentInsurancePersonal+'元'"></uni-list-item>
				<uni-list-item title="医疗保险个人缴纳" :rightText="salaryDetail.healthInsurancePersonal+'元'"></uni-list-item>
				<uni-list-item title="工伤保险个人缴纳" :rightText="salaryDetail.workinjureInsurancePersonal+'元'"></uni-list-item>
				<uni-list-item title="失业保险个人缴纳" :rightText="salaryDetail.lossworkInsurancePersonal+'元'"></uni-list-item>
				<uni-list-item title="生育保险个人缴纳" :rightText="salaryDetail.bornInsurancePersonal+'元'"></uni-list-item>
				<uni-list-item title="个人所得税" :rightText="salaryDetail.personalTax+'元'"></uni-list-item>
				<uni-list-item title="公司代扣代缴合计" :rightText="salaryDetail.pensionPersonal+salaryDetail.endowmentInsurancePersonal
				+salaryDetail.healthInsurancePersonal+salaryDetail.workinjureInsurancePersonal+salaryDetail.lossworkInsurancePersonal+
				salaryDetail.bornInsurancePersonal+salaryDetail.personalTax+'元'"></uni-list-item>
			</uni-list>
		</view>
		<view class="salary_details">
			<uni-section title="公司缴纳详情" class="selection_define" type="line"></uni-section>
			<uni-list>
			    <uni-list-item title="公积金公司缴纳" :rightText="salaryDetail.pensionCompany+'元'"></uni-list-item>
				<uni-list-item title="养老保险公司缴纳" :rightText="salaryDetail.endowmentInsuranceCompany+'元'"></uni-list-item>
				<uni-list-item title="医疗保险公司缴纳" :rightText="salaryDetail.healthInsuranceCompany+'元'"></uni-list-item>
				<uni-list-item title="工伤保险公司缴纳" :rightText="salaryDetail.workinjureCompany+'元'"></uni-list-item>
				<uni-list-item title="失业保险公司缴纳" :rightText="salaryDetail.lossworkCompany+'元'"></uni-list-item>
				<uni-list-item title="生育保险公司缴纳" :rightText="salaryDetail.bornCompany+'元'"></uni-list-item>
				<uni-list-item title="公司缴纳合计" :rightText="salaryDetail.pensionCompany+salaryDetail.endowmentInsuranceCompany+
				salaryDetail.healthInsuranceCompany+salaryDetail.workinjureCompany+salaryDetail.lossworkCompany+
				salaryDetail.bornCompany+'元'"></uni-list-item>
			</uni-list>
		</view>
		<view class="confirm_salary" @click="confirmSlary" v-if="salaryDetail.salaryConfirmStatus == '0'">
			<button type="default" >工资条确认</button>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		data() {
			return {
				salaryId:'',
				salaryDetail:null,
			}
		},
		onLoad:function(option){
			this.salaryId = option.salaryId;
		},
		created(){
			this.selectSalaryDetails();
		},
		methods: {
			selectSalaryDetails(){
				let _this = this;
				let params = {
					userId:store.state.user.userInfo.userId,
					status:'0',
					salaryReleaseTime: _this.selectYear
				}
				_this.sendRequestOfDefine('/system/salary/'+_this.salaryId,params,{},"GET").then(({data})=>{
					console.log(data);
					if(data.code == 200){
						_this.salaryDetail = data
					}

				})
			},
			confirmSlary(){
				let _this = this;
				let params = {
					salaryId: _this.salaryId,
					salaryConfirmStatus:'1', //1-已确认
					salaryConfirmTime: new Date().getTime()
				}
				_this.sendRequestOfDefine('/system/salary',params,{},"PUT").then(({data})=>{
					if(data.code == 200){
						uni.showToast({
							title:'工资确认成功'
						})
						uni.navigateBack({

						})
					}
				})
			}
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

<template>
	<view>
		<view class="">
			<uni-forms ref="askForTimeOffForm" :value="askForTimeOffFormData">
				<uni-forms-item label="请假类型" left-icon="person" name="askForLeaveType">
					<picker mode="selector" :range="askForLeaveTypeList" :value="index" range-key="typeName" @change="bindPickerChange">
						<view>{{askForLeaveTypeList[index].typeName}}</view>
					</picker>
				</uni-forms-item>
			</uni-forms>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				index: 0,
				// 请假表单数据
				askForTimeOffFormData: {
					askForLeaveType: "",
					beginDate: '',
					endDate: '',
					totalTimeLength: '',
					leaveReason: '',
					leaveApprovalStatus: ''
				},
				// 请假类型
				askForLeaveTypeList: [
					{
						typeName: "病假",
						typeCode: "bj"
					},
					{
						typeName: "事假",
						typeCode: "sj"
					},
					{
						typeName: "调休",
						typeCode: "tx"
					},
					{
						typeName: "年假",
						typeCode: "nj"
					},
					{
						typeName: "产假",
						typeCode: "cj"
					},
					{
						typeName: "陪产假",
						typeCode: "pcj"
					},
					{
						typeName: "婚假",
						typeCode: "hj"
					},
				]
			}
		},
		methods: {
			bindPickerChange: function(e) {
				console.log(e)
				console.log('picker发送选择改变，携带值为：' + e.detail.value)
				this.index = e.detail.value
			},
		}
	}
</script>

<style>

</style>

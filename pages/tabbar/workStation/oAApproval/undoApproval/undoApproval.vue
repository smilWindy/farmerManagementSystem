<template>
	<view class="undo_approval_container">
		<uni-list>
			<view class="" v-for="(item,index) in undoApprovalList" :key="index">
				<uni-list-item clickable=true @click="turnToDetailsPage('workInspace')" v-if="item.noteType == 'workInspace'" :title="item.typeText" :note="'申请时间:'+item.approvalTime"
				thumb="/static/define-icon/jinchangn.png"
				thumb-size="lg" :rightText="item.approvalName" showArrow="true">
				</uni-list-item>
				<uni-list-item clickable=true @click="turnToDetailsPage('workOutspace')" v-if="item.noteType == 'workOutspace'" :title="item.typeText" :note="'申请时间:'+item.approvalTime"
				thumb="/static/define-icon/tuichu.png"
				thumb-size="lg" :rightText="item.approvalName" showArrow="true">
				</uni-list-item>
				<!-- <uni-list-item clickable="true" @click="turnToDetailsPage('salaryApproval')" v-if="item.noteType == 'salaryApproval'" :title="item.typeText" :note="'申请时间:'+item.approvalTime"
				thumb="/static/define-icon/gzsh.png"
				thumb-size="lg" :rightText="item.approvalName" showArrow="true">
				</uni-list-item> -->
			</view>
		</uni-list>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				undoApprovalList:[
					{
						typeText: "民工进场申请", //审批类型名称
						noteType: 'workInspace', //审批类型
						approvalTime: "2021-02-10 10:00:35", //申请时间
						approvalName: '张三', //申请人姓名
						approvalID: 'assadd-2423423-2323rwe', //申请人ID
					},
					{
						typeText: "民工退场申请", //审批类型名称
						noteType: 'workOutspace', //审批类型
						approvalTime: "2021-02-10 10:00:35", //申请时间
						approvalName: '李四', //申请人姓名
						approvalID: 'assadd-2423423-2323rwe', //申请人ID
					},
					{
						typeText: "民工工资发放申请", //审批类型名称
						noteType: 'salaryApproval', //审批类型
						approvalTime: "2021-02-10 10:00:35", //申请时间
						approvalName: '赵某某', //申请人姓名
						approvalID: 'assadd-2423423-2323rwe', //申请人ID
					}
				]
			};
		},
		methods:{
			turnToDetailsPage(approvalType){
				console.log(approvalType);
				switch(approvalType){
					case 'workInspace':
						uni.navigateTo({
							url: '../details/workInDetails',
							success: res => {},
							fail: (err) => {
								console.log(err);
							},
							complete: () => {}
						});
						break;
					case 'workOutspace':
						uni.navigateTo({
							url: '../details/workOutDetails',
							success: res => {},
							fail: (err) => {
								console.log(err)
							},
							complete: () => {}
						});
						break;
					case 'salaryApproval':
						uni.navigateTo({
							url: '../details/salaryApprovalDetails',
							success: res => {},
							fail: () => {},
							complete: () => {}
						});
						break;
				}
			}
		}
	}
</script>

<style lang="scss" scoped>

</style>

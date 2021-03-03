<template>
	<view class="undo_approval_container">
		<uni-list v-if="undoApprovalList.length > 0">
			<view class="" v-for="(item,index) in undoApprovalList" :key="index">
				<uni-list-item :clickable="true" @click="turnToDetailsPage(item)" v-if="item.examineType == '0'" title="入场申请" 
				:note="'申请时间:'+item.createTime"
				thumb="/static/define-icon/jinchangn.png"
				thumb-size="lg" :rightText="item.deptName +'/'+item.userName" showArrow="true">
				</uni-list-item>
				<uni-list-item :clickable="true" @click="turnToDetailsPage(item)" v-if="item.examineType == '1'" title="退场申请" 
				:note="'申请时间:'+item.createTime"
				thumb="/static/define-icon/tuichu.png"
				thumb-size="lg" :rightText="item.deptName +'/'+item.userName" showArrow="true">
				</uni-list-item>
			</view>
		</uni-list>
		<view class="" v-if="undoApprovalList.length == 0">
			暂无已处理工作
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		data() {
			return {
				roles: store.state.user.roles,
				role: null,
				userId: store.state.user.userInfo.userId,
				deptId: store.state.user.userInfo.deptId,
				undoApprovalList:[]
			};
		},
		created() {
			this.undoApprovalList = [];
			this.role = this.$getRole(this.roles);
			this.selectEnterSpaceApproval(this.role.roleKey);
			this.selectOutSpaceApproval(this.role.roleKey);
			console.log(this.roles);
			console.log(this.role);
		},
		methods:{
			// 根据用户ID查询入场审批
			selectEnterSpaceApproval(roleKey){
				let _this = this;
				let params = {
					// deptId: _this.deptId,
					examineType: '0',
				}
				switch(roleKey){
					case "nmg":
						// params.userId = _this.userId;
						break;
					case "sgd":
						params.constructionTeamExamine = '0';
						break;
					case "xmb":
						params.constructionTeamExamine = '1'; //如果是项目部审批，则需要加上施工队的审批状态为1
						params.projectDepartmenExamine = '0';
						break;
				}
				_this.sendRequestOfDefine('/system/examine/list',params,{},'GET').then(res=>{
					console.log(res);
					for(let i=0; i<res.data.rows.length; i++){
						_this.undoApprovalList.push(res.data.rows[i]);
					}
					console.log(_this.undoApprovalList)
					
				})
			},
			// 根据用户ID查询退场审批
			selectOutSpaceApproval(roleKey){
				let _this = this;
				let params = {
					examineType: '1'
				}
				switch(roleKey){
					case "nmg":
						// params.userId = _this.userId;
						break;
					case "sgd":
						params.constructionTeamExamine = '0';
						break;
					case "xmb":
						params.constructionTeamExamine = '1'; //如果是项目部审批，则需要加上施工队的审批状态为1
						params.projectDepartmenExamine = '0';
						break;
				}
				_this.sendRequestOfDefine('/system/examine/list',params,{},'GET').then(res=>{
					for(let i=0; i<res.data.rows.length; i++){
						_this.undoApprovalList.push(res.data.rows[i]);
					}
					console.log(res);
				})
			},
			turnToDetailsPage(item){
				switch(item.examineType){
					case '0':
						uni.navigateTo({
							url: '../details/workInDetails?userId='+item.userId+'&deptId='+item.deptId+'&id='+item.id+'&isShowBtn='+'true',
							success: res => {},
							fail: (err) => {
								console.log(err);
							},
							complete: () => {}
						});
						break;
					case '1':
						uni.navigateTo({
							url: '../details/workOutDetails?userId='+item.userId+'&deptId='+item.deptId+'&id='+item.id+'&isShowBtn='+'true',
							success: res => {},
							fail: (err) => {
								console.log(err)
							},
							complete: () => {}
						});
						break;
					case 'salaryApproval':
						uni.navigateTo({
							url: '../details/salaryApprovalDetails?userId='+item.userId+'&deptId='+item.deptId+'&id='+item.id+'&isShowBtn='+'true',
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

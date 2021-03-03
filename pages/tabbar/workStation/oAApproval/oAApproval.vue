<template>
	<view>
		<view class="option_item_container">
			<uni-list>
				<uni-list-item showBadge="true" :badge-text="badgeText+''" badgeType="error" class="item_font" thumb="/static/define-icon/daichuli.png" 
					title="待处理" note="" clickable  @click="undoApproval" link></uni-list-item>
				<uni-list-item class="item_font" thumb="/static/define-icon/yichuli.png" 
					title="已处理" note="" clickable  @click="doneApproval" link></uni-list-item>
				<!-- <uni-list-item class="item_font" thumb="/static/define-icon/hetong_union1.png" 
					title="我发起的" note="" clickable  @click="myContract" link></uni-list-item> -->
			</uni-list>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		data() {
			return {
				badgeText:0,
				roles: store.state.user.roles,
				role: null,
				undoApprovalListOfTc:[],
				undoApprovalListOfRc:[],
			}
		},
		created() {
			this.undoApprovalListOfTc=[];
			this.undoApprovalListOfRc=[];
			this.role = this.$getRole(this.roles);
			this.selectEnterSpaceApproval(this.role.roleKey);
			this.selectOutSpaceApproval(this.role.roleKey);
		},
		methods: {
			// 根据用户ID查询入场审批
			selectEnterSpaceApproval(roleKey){
				let _this = this;
				let params = {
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
						_this.undoApprovalListOfRc.push(res.data.rows[i]);
					}
					_this.badgeText += _this.undoApprovalListOfRc.length;
					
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
						_this.undoApprovalListOfTc.push(res.data.rows[i]);
					}
					_this.badgeText += _this.undoApprovalListOfTc.length;
				})
			},
			undoApproval(){
				uni.navigateTo({
					url: './undoApproval/undoApproval',
					success: res => {},
					fail: (err) => {
						console.log(err)
					},
					complete: () => {}
				});
			},
			doneApproval(){
				uni.navigateTo({
					url: './doneApproval/doneApproval',
					success: res => {},
					fail: (err) => {
						console.log(err)
					},
					complete: () => {}
				});
			}
		}
	}
</script>

<style>

</style>

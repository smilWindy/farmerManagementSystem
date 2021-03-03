<template>
	<view class="common_container">
		<worker-common-info :personInfo="personInfo" :IDAttachmentsList="IDAttachmentsList" 
		:assignFilesAttachmentList="assignFilesAttachmentList"></worker-common-info>
		<view class="btn_container" v-if="isShowBtn=='true'">
			<button type="default" class="back_btn" @click="denyApplication">驳回</button>
			<button type="default" class="opr_btn" @click="uploadAttachments">上传附件</button>
			<button type="default" class="opr_btn"  @click="confirmEnterWorkSpace">确认进场</button>
		</view>
		<uni-popup ref="popupOfDeny" type="dialog">
			<uni-popup-dialog type="input" mode="input" title="打回原因" cancelText="取消" confirmText="确定" @close="closePopup" @confirm="confirm"></uni-popup-dialog>
		</uni-popup>
		<upload-files @closeuploadcomponents="closeUploadComponents" :nmgInfo="passData" v-if="isShowUploadFile">
			
		</upload-files>
	</view>
</template>

<script>
	import store from '@/store';
	import workerCommonInfo from '../../../../../components/defineComponents/workerCommonInfo';
	import uploadFiles from '../../../../../components/defineComponents/uploadFiles';
	import uniPopup from '@/components/uni-popup/uni-popup.vue';
	import uniPopupDialog from '@/components/uni-popup/uni-popup-dialog.vue';
	export default {
		components: {workerCommonInfo,uniPopup, uniPopupDialog,uploadFiles},
		data() {
			return {
				isShowUploadFile: false,
				passData: null,
				denyBtn: false,
				upload_btn: false, //施工队按钮
				confirm_btn: false, //
				roles: store.state.user.roles,
				role: null,
				userId: store.state.user.userInfo.userId,
				deptId: store.state.user.userInfo.deptId,
				personInfo:store.state.user.userInfo,
				examineFormData:{
					userId: store.state.user.userInfo.userId,
					userName: store.state.user.userInfo.nickName,
					deptId: store.state.user.userInfo.deptId,
					deptName:store.state.user.userInfo.dept.deptName,
					examineType:'1',
					constructionTeamExamine:'',
					constructionTeamExamine_time:'',
					constructionTeamUserId:'',
					projectDepartmenExamine:'',
					projectDepartmenExamineTime:'',
					projectDepartmenUserId:'',
					repulseInfo:'',
					status: ''
				},
				IDAttachmentsList:[], //身份证正反面数组
				assignFilesAttachmentList:[] ,//农名工与公司签订的协议
				isShowBtn: false,
			};
		},
		onLoad: function (option) { //option为object类型，会序列化上个页面传递的参数
			console.log('option参数');
			console.log(option)
			this.passData = option;
			this.isShowBtn = option.isShowBtn;
		},
		created() {
			this.role = this.$getRole(this.roles);
			this.selectAttachmentsListResources('0');
			this.selectAttachmentsListResources('1');
			console.log(this.role.roleKey)
		},
		methods:{
			closeUploadComponents(value){
				let _this = this;
				_this.isShowUploadFile = value;
				_this.selectAttachmentsListResources('0');
				_this.selectAttachmentsListResources('1');
			},
			// 根据资源类型查询身份证资源附件
			selectAttachmentsListResources(resourcesType){
				let _this = this;
				let params = {
					userId: _this.passData.userId,
					deptId: _this.passData.deptId,
					resourcesType: resourcesType
				};
				_this.sendRequestOfDefine('/system/resources/list',params,{},"GET").then(res=>{
					console.log(res)
					if(resourcesType == '0'){
						this.IDAttachmentsList = res.data.rows; //查询身份证资源
					}else if(resourcesType == '1'){
						this.assignFilesAttachmentList = res.data.rows;// 查询劳动合同资源附件
					}
					
				});
			},
			// 确认进场
			confirmEnterWorkSpace(){
				let _this = this;
				switch(_this.role.roleKey){
					case "nmg":
						
						break;
					case "sgd":
						let params1={
							id:_this.passData.id,
							constructionTeamExamine:'1',
							constructionTeamExamine_time: new Date().getTime(),
							constructionTeamUserId:_this.userId,
						};
						_this.updateApprovalState(params1)
						break;
					case "xmb":
						let params2 = {
							id:_this.passData.id,
							projectDepartmenExamine:'1',
							projectDepartmenExamineTime:new Date().getTime(),
							projectDepartmenUserId:_this.userId,
						};
						_this.updateApprovalState(params2)
						break;
				}
			},
			// 驳回进场请求
			denyApplication(){
				this.$refs.popupOfDeny.open();
			},
			close(done){
				// TODO 做一些其他的事情，before-close 为true的情况下，手动执行 done 才会关闭对话框
				// ...
				done()
			},
			/**
			 * 点击确认按钮触发
			 * @param {Object} done
			 * @param {Object} value
			 */
			confirm(done,value){
				// 输入框的值
				console.log(value)
				let _this = this;
				switch(_this.role.roleKey){
					case "nmg":
						
						break;
					case "sgd":
						let params1={
							id:_this.passData.id,
							repulseInfo:value,
							constructionTeamExamine:'0',
							constructionTeamExamine_time: new Date().getTime(),
							constructionTeamUserId:_this.userId,
						};
						_this.updateApprovalState(params1)
						break;
					case "xmb":
						let params2 = {
							id:_this.passData.id,
							projectDepartmenExamine:'0',
							constructionTeamExamine:'0',
							projectDepartmenExamineTime:new Date().getTime(),
							projectDepartmenUserId:_this.userId,
							repulseInfo:value
						};
						_this.updateApprovalState(params2)
						break;
				}
				
				// TODO 做一些其他的事情，手动执行 done 才会关闭对话框
				// ...
				done()
			},
			// 修改审批状态
			updateApprovalState(params){
				this.sendRequestOfDefine('/system/examine',JSON.stringify(params),{},'PUT').then(({data})=>{
					if(data.code == 200){
						uni.showToast({
							title:'操作成功'
						})
						uni.navigateBack({
							
						})
					}
				})
			},
			// 上传附件
			uploadAttachments(){
				let _this=this;
				_this.isShowUploadFile = true;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.common_container{
		padding: 20rpx;
		.btn_container{
			display: flex;
			flex-direction: row;
			justify-content: space-between;
			position: fixed;
			bottom: 0;
			width: 100%;
			background: #fff;
			padding: 5px;
			.opr_btn{
				background: #54b4fe;
				color: #fff;
			}
			.back_btn{
				background: orange;
				color: #fff;
			}
		}
	}
</style>

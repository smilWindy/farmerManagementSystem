<template>
	<view>
		<view class="image_attachment" v-for="(item,index) in assignFilesAttachmentList" :key="index" >
			<image @click="previewImages(globalUrl+'/common/download/resource?resource='+item.resources,preViewArrayOfLdht)"
				   :src="globalUrl+'/common/download/resource?resource='+item.resources"></image>
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		data() {
			return {
				userId: store.state.user.userInfo.userId,
				deptId: store.state.user.userInfo.deptId,
				assignFilesAttachmentList:[],
				globalUrl:store.state.globalUrl,
			}
		},
		created(){
			this.selectContract();
		},
		methods: {
			//查询我的劳动合同
			selectContract(){
				let _this = this;
				let params = {
					userId: _this.userId,
					resourcesType: '1',
					status:'0'
				};
				_this.sendRequestOfDefine('/system/resources/list',params,{},"GET").then(res=>{
					this.assignFilesAttachmentList = res.data.rows;// 查询劳动合同资源附件
				});
			}
		}
	}
</script>

<style>

</style>

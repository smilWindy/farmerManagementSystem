<template>
	<view class="common_notice_container_info">
		<view class="notice_container">
			<view class="notice_title_container">基本信息：</view>
			<view class="notice_base_info_contianer">
				<text>公告标题：{{commonNoticeDetailItem.noticeTitle}}</text>
				<text>类型：{{commonNoticeDetailItem.noticeType}}</text>
				<text>发布时间：{{commonNoticeDetailItem.createTime}}</text>
				<text>发布人：{{commonNoticeDetailItem.createBy}}</text>
			</view>
		</view>
		<view class="notice_container">
			<view class="notice_title_container">公告内容：</view>
			<view class="notice_base_info_contianer">
				<rich-text :nodes="commonNoticeDetailItem.noticeContentNodes"></rich-text>
			</view>
		</view>
	</view>
</template>

<script>
	import htmlParser from '@/common/html-parser'
	export default {
		data() {
			return {
				commonNoticeDetailItem:null,
			};
		},
		onLoad(){
		    // 监听事件  
		    uni.$on('noticedetails',(commonNoticeDetailItem)=>{  
		        this.commonNoticeDetailItem = commonNoticeDetailItem;
				console.log("页面传递参数");
				this.commonNoticeDetailItem.noticeContentNodes = htmlParser(this.commonNoticeDetailItem.noticeContent);
				console.log(this.commonNoticeDetailItem)
		    })  
		},  
		onUnload() {  
		    // 移除监听事件  
			uni.$off('noticedetails');  
		},
	}
</script>

<style lang="scss" scoped>
	.common_notice_container_info{
		margin-bottom: 60rpx;
		padding: 0 20rpx;
	}
	.notice_title_container{
		margin: 20rpx 0;
		padding: 0 5px;
		border-left: 5px solid #199ed8;
		border-radius: 3px;
		font-weight: bold;
		color: #525252;
	}
	.notice_base_info_contianer{
		display: flex;
		flex-direction: column;
		color: #676869;
		padding: 0 20rpx;
		text{
			padding: 3px 0;
		}
	}
</style>

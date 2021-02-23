<template>
	<view>
		<view class="option_item_container">
			<uni-list>
				<uni-list-item showBadge="true" badge-text="99" class="item_font" thumb="/static/define-icon/daichuli.png" 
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
	export default {
		data() {
			return {
				
			}
		},
		methods: {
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

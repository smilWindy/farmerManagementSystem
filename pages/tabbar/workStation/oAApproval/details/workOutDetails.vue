<template>
	<view class="common_container">
		<view class="personInfoContainer">
			<view class="title_container">基本信息：</view>
			<text>姓名:{{personInfo.username}}</text>
			<text>性别:{{personInfo.usersex}}</text>
			<text>民族:{{personInfo.userNational}}</text>
			<text>婚姻状况:{{personInfo.marriage}}</text>
			<text>出生日期:{{personInfo.bornBirth}}</text>
			<text>年龄:{{personInfo.age}}</text>
			<text>所在劳务队:{{personInfo.wokerTeam}}</text>
			<text>所在班组:{{personInfo.classGroup}}</text>
			<text>工种:{{personInfo.workerType}}</text>
			<text>籍贯:{{personInfo.originCountry}}</text>
			<text>联系电话:{{personInfo.contactPhone}}</text>
			<text>个人身份证号:{{personInfo.IDNumber}}</text>
			<text>家庭住址:{{personInfo.familyAddress}}</text>
			<text>紧急联系人:{{personInfo.emergencyContactPerson}}</text>
			<text>紧急联系人电话:{{personInfo.emergencyContactPersonPhone}}</text>
		</view>
		<view class="IDAttachmentInfo">
			<view class="title_container">身份证信息：</view>
			<view class="attachItemContainer" v-for="(item,index) in IDAttachmentsList">
				<image class="tip_image" src="../../../../../static/define-icon/shenfenzhengzhengmian.png" mode=""></image>
			</view>
		</view>
		<view class="assignFilesAttachmentInfo">
			<view class="title_container">附件信息：</view>
			<view class="" v-for="(item,index) in assignFilesAttachmentList" :key="index">
				<view class="attachItemContainer" v-if="item.fileType == 'pdf'">
					<image src="../../../../../static/define-icon/class_1.png">xxxxx进场须知.pdf</image>
				</view>
				<view class="attachItemContainer" v-if="item.fileType == 'doc' || item.fileType == 'docx' ">
					<image src="../../../../../static/define-icon/class_2.png">xxxx劳动协议.doc</image>
				</view>
				<view class="attachItemContainer" v-if="item.fileType == 'xls' || item.fileType == 'xlsx' ">
					<image src="../../../../../static/define-icon/class_3.png">xxxxx进场须知.xlsx</image>
				</view>
				<view class="attachItemContainer" v-if="item.fileType == 'ppt' || item.fileType == 'pptx' ">
					<image src="../../../../../static/define-icon/class_5.png">xxxxx进场须知.ppt</image>
				</view>
				<view class="attachItemContainer" v-if="item.fileType == 'txt'">
					<image src="../../../../../static/define-icon/class_4.png">xxxxx进场须知.txt</image>
				</view>
				<view class="attachItemContainer"  v-if="item.fileType == 'zip' || item.fileType == 'rar'">
					<image src="../../../../../static/define-icon/class_6.png">xxxxx进场须知.zip</image>
				</view>
			</view>ut
		</view>
		<button type="primary" @click="confirmOutWorkSpace">确认退场</button>
		<button type="primary" @click="denyApplication">驳回</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				personInfo:{
					username:"张三", // 姓名
					usersex:"男", // 性别
					userNational:"汉族", // 民族
					marriage: "未婚", //婚姻状况
					bornBirth: "1988-10-13", //出生日期
					age: '35', //年龄
					enterWorkspceDate: '2020-10-20 14:50', //进场日期
					wokerTeam: 'xxxx劳务队', // 所在劳务队
					classGroup: 'xxxx一班', // 所在班组
					workerType: "水泥工", // 工种
					originCountry: '云南大姚', //籍贯
					contactPhone: '18853426178', //联系电话
					IDNumber: '167136192691287193279348X', //个人身份证号
					familyAddress: "云南盈江", //家庭住址
					emergencyContactPerson: '赵四', //紧急联系人
					emergencyContactPersonPhone: '13567562234', //紧急联系人电话
				},
				IDAttachmentsList:[
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'pdf', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					},
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'pdf', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					}
				], //身份证正反面数组
				assignFilesAttachmentList:[
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'pdf', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					},
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'doc', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					},
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'txt', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					},
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'ppt', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					},
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'xlsx', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					},
					{
						fileID: '1241343hagdjabf', //文件ID
						fileType: 'zip', //文件类型
						fileName: 'xxxx劳动协议', //文件名
						filePath: 'D://filesUpload//2020-12//', //文件路径
						contentType: 'application/pdf', //文本类型
					}
				] //农名工与公司签订的协议
			};
		},
		created() {
			
		},
		methods:{
			// 确认进场
			confirmEnterWorkSpace(){
				
			},
			// 驳回进场请求
			denyApplication(){
				
			}
		}
	}
</script>

<style lang="scss" scoped>
	.common_container{
		padding: 40rpx;
		.title_container{
			margin: 10px;
			padding: 0 5px;
			border-left: 5px solid #199ed8;
			border-radius: 3px;
			font-weight: bold;
			color: #525252;
		}
	}
</style>

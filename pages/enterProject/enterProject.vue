<template>
	<view class="common_picker_container">
		<!-- <view class="picker_container">
			<view class="uni-title uni-common-pl">选择所在劳务队</view>
			<view class="uni-list">
				<view class="uni-list-cell">
					<view class="uni-list-cell-db">
						<picker mode="selector" @change="bindPickerChange" :value="indexOfOrg" range-key="orgName" :range="orgArray">
							<view class="uni-input">{{orgArray[indexOfOrg].orgName}}</view>
						</picker>
					</view>
				</view>
			</view>
		</view>
		<view class="picker_container">
			<view class="uni-title uni-common-pl">选择所属项目</view>
			<view class="uni-list">
				<view class="uni-list-cell">
					<view class="uni-list-cell-db">
						<picker mode="selector" @change="bindPickerChangeProject" :value="indexOfProject" range-key="projectName" :range="projectArray">
							<view class="uni-input">{{projectArray[indexOfProject].projectName}}</view>
						</picker>
					</view>
				</view>
			</view>
		</view> -->
		<view class="form_container">
			<uni-forms ref="form" >
				<view class="form_content">
					<uni-forms-item label="姓名" name="userName" labelWidth="100">
						<input v-model="personInfoData.nickName" @confirm="confirmForm('personInfoData.nickName',$event.detail.value)" class="uni-input-border" type="text" placeholder="输入姓名"
						 @blur="binddata('personInfoData.nickName',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="性别" class="icon-container" name="usersex" labelWidth="100">
						<radio-group v-model="personInfoData.sex" name="personInfoData.sex" >
							<label>
								<radio value="0" /><text>男</text>
							</label>
							<label>
								<radio value="1" /><text>女</text>
							</label>
						</radio-group>
					</uni-forms-item>
					<uni-forms-item label="民族" name="userNational" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('personInfo.userNational',$event.detail.value)" class="uni-input-border" type="text" placeholder="输入民族"
						 @blur="binddata('personInfo.userNational',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="婚姻状况" name="marriage" labelWidth="100">
						<radio-group name="personInfo.marriage">
							<label>
								<radio value="yh" /><text>已婚</text>
							</label>
							<label>
								<radio value="wh" /><text>未婚</text>
							</label>
							<label>
								<radio value="ly" /><text>离异</text>
							</label>
						</radio-group>
					</uni-forms-item>
					<uni-forms-item label="出生日期" name="bornBirth" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('personInfo.bornBirth',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择出生日期"
						 @blur="binddata('personInfo.bornBirth',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="年龄" name="age" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('personInfo.age',$event.detail.value)" class="uni-input-border" type="text" placeholder="输入年龄"
						 @blur="binddata('personInfo.age',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="进场日期" name="enterWorkspceDate" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('personInfo.enterWorkspceDate',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择进场日期"
						 @blur="binddata('personInfo.enterWorkspceDate',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="所在劳务队" name="wokerTeam" labelWidth="100">
						<view class="picker_container">
							<view class="uni-list">
								<view class="uni-list-cell">
									<view class="uni-list-cell-db">
										<picker mode="selector" @change="bindPickerChange" :value="indexOfOrg" range-key="orgName" :range="orgArray">
											<view class="uni-input">{{orgArray[indexOfOrg].orgName}}</view>
										</picker>
									</view>
								</view>
							</view>
						</view>
					</uni-forms-item>
					<uni-forms-item label="班组" name="classGroup" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('personInfo.classGroup',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择所在班组"
						 @blur="binddata('personInfo.classGroup',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="籍贯" name="username" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写籍贯"
						 @blur="binddata('username',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="工种" name="username" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="选择工种"
						 @blur="binddata('username',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="个人联系方式" name="phonenumber" labelWidth="100">
						<input v-model="personInfoData.phonenumber"  @confirm="confirmForm('personInfoData.phonenumber',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写个人联系方式"
						 @blur="binddata('personInfoData.phonenumber',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="身份证号" name="username" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写身份证号"
						 @blur="binddata('username',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="家庭住址" name="username" labelWidth="100">
						<input v-model="personInfoData.address" ref="usernameInput" @confirm="confirmForm('personInfoData.address',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写家庭住址"
						 @blur="binddata('personInfoData.address',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="紧急联系人" name="username" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写紧急联系人"
						 @blur="binddata('username',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="与紧急联系人的关系" name="username" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写与紧急联系人的关系"
						 @blur="binddata('username',$event.detail.value)" />
					</uni-forms-item>
					<uni-forms-item label="紧急联系人电话" name="username" labelWidth="100">
						<input ref="usernameInput" @confirm="confirmForm('username',$event.detail.value)" class="uni-input-border" type="text" placeholder="填写紧急联系人电话"
						 @blur="binddata('username',$event.detail.value)" />
					</uni-forms-item>
				</view>
				<button type="default" class="define_btn" @click="nextToUploadCertifications">下一步</button>
			</uni-forms>
		</view>
		<view class="">
			<!-- 下一步是进入身份证识别界面，暂时不开发 -->
			<!-- <button type="default" @click="nextStep">下一步</button> -->
			<!-- <button type="default" @click="commitResult">提交信息</button> -->
		</view>
	</view>
</template>

<script>
	import store from '@/store';
	export default {
		data() {
			return {
				// personInfo:{
				// 	username:"张三", // 姓名
				// 	usersex:"男", // 性别
				// 	userNational:"汉族", // 民族
				// 	marriage: "未婚", //婚姻状况
				// 	bornBirth: "1988-10-13", //出生日期
				// 	age: '35', //年龄
				// 	enterWorkspceDate: '2020-10-20 14:50', //进场日期
				// 	wokerTeam: 'xxxx劳务队', // 所在劳务队
				// 	classGroup: 'xxxx一班', // 所在班组
				// 	workerType: "水泥工", // 工种
				// 	originCountry: '云南大姚', //籍贯
				// 	contactPhone: '18853426178', //联系电话
				// 	IDNumber: '167136192691287193279348X', //个人身份证号
				// 	familyAddress: "云南盈江", //家庭住址
				// 	emergencyContactPerson: '赵四', //紧急联系人
				// 	emergencyContactPersonPhone: '13567562234', //紧急联系人电话
				// },
				personInfoData:store.state.user.userInfo,
				selectOrgObject: '',
				indexOfOrg: 0,
				indexOfProject: 0,
				paramsArray: {
					orgId: '',
					projectId: '',
				},
				orgArray: [
					{orgName: '劳务公司1', orgId: '001'},
					{orgName: '劳务公司2', orgId: '002'},
					{orgName: '劳务公司3', orgId: '003'},
					{orgName: '劳务公司4', orgId: '004'},
				],
				projectArray: [
					{projectName: '项目1', projectId: '001'},
					{projectName: '项目2', projectId: '002'},
					{projectName: '项目3', projectId: '003'},
					{projectName: '项目4', projectId: '004'},
				]
			};
		},
		created() {
			console.log("用户信息");
			console.log(this.personInfoData)
		},
		methods:{
			// 下一步跳转到证件上传页面
			nextToUploadCertifications(){
				console.log(this.personInfoData);
				uni.navigateTo({
					url: 'uploadCertifications/uploadCertifications?'+this.personInfoData,
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			},
			bindPickerChange(e){
				this.paramsArray.orgId = this.orgArray[e.target.value].orgId;
				let selectedOrg = this.orgArray[e.target.value];
				this.paramsArray.orgId = this.orgArray[e.target.value].orgId;
				console.log("选中的机构为"+this.orgArray[e.target.value].orgName +'---'+ this.orgArray[e.target.value].orgId)
				this.indexOfOrg = e.target.value
			},
			bindPickerChangeProject(e){
				this.paramsArray.projectId = this.projectArray[e.target.value].projectId;
				let selectedProject = this.orgArray[e.target.value];
				console.log("选中的项目为"+this.projectArray[e.target.value].projectName +'---'+ this.projectArray[e.target.value].projectId)
				this.indexOfProject = e.target.value
			},
			nextStep(){
				uni.navigateTo({
					url: 'realNameAuthentication/realNameAuthentication'
				})
			},
			commitResult(){
				//将数据保存到数据库后，跳转到tab页
				// this.paramsArray，保存数据到数据库
				// 跳转到tab页面
				uni.switchTab({
					url: '../tabbar/workStation/workStation'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.common_picker_container{
		display: flex;
		flex-direction: column;
		.picker_container{
			display: flex;
			padding: 10px;
		}
	}
	.define_btn{
		position: fixed;
		bottom: 10px;
		width: 93%;
		background: #54b4fe;
		color: #fff;
	}
	.form_content{
		padding-bottom: 60rpx;
	}
</style>

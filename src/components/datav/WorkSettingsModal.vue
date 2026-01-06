<template>
  <el-dialog class="work-settings-modal" title="作业配置" :visible.sync="dialogVisible">
    <el-form ref="form" :model="form" :rules="rules">
      <el-form-item label="设备ID" label-width="120px" prop="robotId">
        <el-select v-model="form.robotId" placeholder="请选择" size="small">
          <el-option
            v-for="item in robotList"
            :key="item.id"
            :label="item.robotName + '【' + item.robotNo + '】'"
            :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="作业时间段" label-width="120px" prop="taskStartTime">
        <el-time-picker
          is-range
          v-model="taskTimeRange"
          size="small"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          placeholder="选择时间范围"
          format="HH:mm"
        ></el-time-picker>
      </el-form-item>
      <el-form-item label="充电SOC阈值" label-width="120px" prop="socShreshold">
        <el-input v-model.number="form.socShreshold" type="number" :min="0" :max="100" :step="1" style="width: 100px" autocomplete="off" size="small"></el-input>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close" size="small">取 消</el-button>
      <el-button type="primary" @click="submit" size="small">确 定</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { defineComponent } from 'vue';
import { request } from '@/api';

export default defineComponent({
  name: 'WorkSettingsModal',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    const date = new Date();
    return {
      dialogVisible: this.visible,
      robotList: [],
      form: {
        id: '',
        robotId: '',
        taskStartTime: String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0'),
        taskEndTime: '23:59',
        socShreshold: '',
      },
      taskTimeRange: [new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes()), new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59)],
      rules: {
        robotId: [
          { required: true, message: '请选择设备', trigger: 'blur' },
        ],
        taskStartTime: [
          { required: true, message: '请选择作业时间段', trigger: 'blur' },
          { validator: (rule, value, callback) => {
            if (this.taskTimeRange[0] > this.taskTimeRange[1]) {
              callback(new Error('开始时间不能大于结束时间'));
              return;
            }

            const date = new Date();
            if (this.taskTimeRange[0] < new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes())) {
              callback(new Error('开始时间不能小于当前时间'));
              return;
            }
            callback();
          }}
        ],
        socShreshold: [
          { required: true, message: '请输入充电SOC阈值', trigger: 'blur' },
          { type: 'number', message: '请输入数字', trigger: 'blur' },
        ],
      },
    };
  },
  watch: {
    visible(val) {
      this.dialogVisible = val;
    },
    dialogVisible(val) {
      this.$emit('update:visible', val);
    },
    taskTimeRange(val) {
      this.form.taskStartTime = String(val[0].getHours()).padStart(2, '0') + ':' + String(val[0].getMinutes()).padStart(2, '0');
      this.form.taskEndTime = String(val[1].getHours()).padStart(2, '0') + ':' + String(val[1].getMinutes()).padStart(2, '0');
    },
    'form.robotId'(val) {
      this.getRobotWorkSettings();
    },
  },
  methods: {
    getRobotList() {
      request('/robot/robotInfo/queryRobotInfoList', {
        data: {},
      }).then(data => {
        if (data.code === 0) {
          this.robotList = data.data;
          this.selectedRobotId = this.robotList[0].id;
        }
      });
    },
    async getRobotWorkSettings() {
      const res = await request('/robot/robotInspection/getTaskParamByRobot', {
        data: {
          robotId: this.form.robotId,
        }
      });

      if (res.code === 0 && res.data) {
        this.form.id = res.data.id;
        this.form.socShreshold = parseInt(res.data.socShreshold || 0);
        if (res.data.taskStartTime) {
          this.form.taskStartTime = res.data.taskStartTime;
          this.taskTimeRange[0].setHours(parseInt(res.data.taskStartTime.split(':')[0]));
          this.taskTimeRange[0].setMinutes(parseInt(res.data.taskStartTime.split(':')[1]));
        }
        if (res.data.taskEndTime) {
          this.form.taskEndTime = res.data.taskEndTime;
          this.taskTimeRange[1].setHours(parseInt(res.data.taskEndTime.split(':')[0]));
          this.taskTimeRange[1].setMinutes(parseInt(res.data.taskEndTime.split(':')[1]))
        }
        this.taskTimeRange = [this.taskTimeRange[0], this.taskTimeRange[1]];
      }
    },
    close() {
      this.$emit('update:visible', false);
    },
    submit() {
      this.$refs.form.validate().then(valid => {
        if (valid) {
          request('/robot/robotInspection/saveTaskParamByRobot', {
            data: this.form,
          }).then(res => {
            if (res.code === 0) {
              this.$message.success('保存成功');

              this.$emit('update:visible', false);
            }
          });
        }
      });
    },
  },
  mounted() {
    this.getRobotList();
  },
});
</script>
<style lang="less">
.work-settings-modal {
  .el-dialog {
    // background-color: #123253;
    background-color: #123f5f;
    .el-dialog__header .el-dialog__title {
      color: #fff;
    }
    .el-dialog__close {
      color: #fff;
    }
    .el-form-item__label {
      color: #fff;
    }
    .el-input__inner {
      background-color: #3b77aa;
      font-weight: bold;
      border-color: #42a8df;
      color: #fff;
      &::placeholder {
        color: #fff;
      }
    }
    .el-range-separator,
    .el-input__icon {
      color: #fff;
    }
  }
}
</style>
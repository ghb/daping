
import Vue from 'vue'
import Vuex from 'vuex'
// 应用vuex插件
Vue.use(Vuex)

// 创建并暴露store
export default new Vuex.Store({
    // 数据,相当于data
    state: {
        page1: {
            devicesNumber: 4,
            devicesOnlineNumber: 4,
            alarmsNumber: 20,
            alarmsActivationNumber: 0,
            total: 101,
            totalDay: 5.2,
        },
        page2: {},
        page3: {},
        page4: {},
        page5: {},
        default: {
            defaultX: 50,
            defaultY: 50,
        },

    },
    //准备getters——用于将state中的数据进行加工
    getters: {

    },
    //准备mutations——用于操作数据（state）
    mutations: {
        // 保存当前数据
        savePage1(state, data) {
            state.page1 = data;
        },
        // 保存当前数据
        savePage2(state, data) {
            state.page2 = data;
        },
        // 保存当前数据
        savePage3(state, data) {
            state.page3 = data;
        },
        // 保存当前数据
        savePage4(state, data) {
            state.page4 = data;
        },
        // 保存当前数据
        savePage5(state, data) {
            state.page5 = data;
        },
        // 保存当前数据
        saveDefault(state, data) {
            state.default = data;
        },
    },
    //准备actions——用于响应组件中的动作
    actions: {

    },
    modules: {}
})
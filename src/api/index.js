/**
 * 接口基础地址
 */
const API_BASE = 'http://localhost:48080/admin-api'; //43.139.143.59  101.201.41.210

/**
 * websocket 消息服务地址
 */
export const WS_URL = 'ws://101.201.41.210:9099/websocket';

/**
 * 巡逻狗 robotNo
 */
export const PatrolDogNo = 'lxaic2-62';

/**
 * 工具狗 robotNo
 */
export const ToolDogNo = 'lxaic1-8';

export const request = async (url, options) => {
  return await fetch(`${API_BASE}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'tenant-id': '1',
      ...options.headers,
    },
    body: JSON.stringify(options.data),
  }).then(res => res.json());
};

/**  http://101.201.41.210:18080/#/play/wasm/ws%3A%2F%2F101.201.41.210%3A80%2Frtp%2F34020000001340000044_34020000001340000045.flv
 * 查询获取工具狗在线动态信息
 */
export const selectRobotInfoById = (params) => {
  return request('/robot/robotInfo/selectRobotInfoById', { data: params });
}

// 查询设备列表
export const fetchDeviceList = (params) => {
  return request('/robot/robotInfo/queryRobotInfoList', { data: params }); //selectRobotInfoList
}

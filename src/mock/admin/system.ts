import { MockMethod } from 'vite-plugin-mock';

const users = [
  { id: 1, name: '张三', role: 'admin', org: '总经办', phone: '13800138000', status: 'active' },
  { id: 2, name: '李四', role: 'manager', org: '生产部', phone: '13800138001', status: 'active' },
  { id: 3, name: '王五', role: 'farmer', org: '一号合作社', phone: '13800138002', status: 'active' },
  { id: 4, name: '赵六', role: 'processor', org: '第一加工厂', phone: '13800138003', status: 'active' },
  { id: 5, name: '孙七', role: 'farmer', org: '二号合作社', phone: '13800138004', status: 'inactive' },
];

const devices = [
  { id: 1, name: '气象站-A01', type: 'sensor', location: '一号茶园', status: 'online', lastActive: '2024-03-21 10:00', battery: 85 },
  { id: 2, name: '监控球机-B02', type: 'camera', location: '二号茶园', status: 'online', lastActive: '2024-03-21 10:00' },
  { id: 3, name: '植保无人机-D01', type: 'drone', location: '设备库', status: 'offline', lastActive: '2024-03-20 16:00', battery: 100 },
  { id: 4, name: '土壤传感器-S03', type: 'sensor', location: '三号茶园', status: 'malfunction', lastActive: '2024-03-19 08:00', battery: 0 },
];

const settings = {
  categories: [
    { id: 1, name: '绿茶', processTemplate: ['杀青', '揉捻', '干燥'] },
    { id: 2, name: '红茶', processTemplate: ['萎凋', '揉捻', '发酵', '干燥'] },
    { id: 3, name: '乌龙茶', processTemplate: ['晒青', '摇青', '杀青', '揉捻', '烘焙'] },
  ],
  rules: [
    { id: 1, name: '高温预警', metric: '温度', condition: '>', threshold: 35, unit: '℃', enabled: true },
    { id: 2, name: '干旱预警', metric: '土壤湿度', condition: '<', threshold: 20, unit: '%', enabled: true },
    { id: 3, name: '虫情预警', metric: '虫口密度', condition: '>', threshold: 50, unit: '头/百叶', enabled: false },
  ]
};

export default [
  {
    url: '/api/admin/system/users',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: users };
    },
  },
  {
    url: '/api/admin/system/devices',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: devices };
    },
  },
  {
    url: '/api/admin/system/settings',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: settings };
    },
  },
] as MockMethod[];

import { MockMethod } from 'vite-plugin-mock';

const sensorData = [
  { id: 1, device: '空气温湿度传感器-A01', type: 'temperature', value: '24.5', unit: '°C', location: '一号茶园-东区', status: 'online', lastUpdate: '2024-03-22 14:30:00' },
  { id: 2, device: '空气温湿度传感器-A01', type: 'humidity', value: '60', unit: '%', location: '一号茶园-东区', status: 'online', lastUpdate: '2024-03-22 14:30:00' },
  { id: 3, device: '土壤PH传感器-B02', type: 'soil', value: '6.5', unit: 'pH', location: '一号茶园-西区', status: 'online', lastUpdate: '2024-03-22 14:25:00' },
  { id: 4, device: '土壤氮磷钾传感器-B03', type: 'soil', value: 'N:120 P:45 K:150', unit: 'mg/kg', location: '二号茶园-南区', status: 'warning', lastUpdate: '2024-03-22 14:20:00' },
  { id: 5, device: '光照传感器-L01', type: 'light', value: '45000', unit: 'Lux', location: '一号茶园-中心', status: 'online', lastUpdate: '2024-03-22 14:30:00' },
  { id: 6, device: '虫情测报灯-C01', type: 'camera', value: '正常', unit: '', location: '三号茶园', status: 'offline', lastUpdate: '2024-03-22 10:00:00' },
];

const warningData = [
  { id: 1, type: '高温预警', level: 'orange', time: '2024-03-22 14:00', message: '预计明日气温超过35度，请做好遮阳防晒措施', location: '全园', status: 'active' },
  { id: 2, type: '土壤缺水', level: 'yellow', time: '2024-03-22 09:30', message: '二号茶园土壤湿度低于30%，建议开启滴灌系统', location: '二号茶园', status: 'active' },
  { id: 3, type: '虫害预警', level: 'blue', time: '2024-03-21 16:00', message: '三号茶园发现少量小绿叶蝉，请注意监测', location: '三号茶园', status: 'resolved' },
];

const cameraData = [
  { id: 1, name: '一号茶园全景', location: '一号茶园-高塔', status: 'online', cover: 'https://images.unsplash.com/photo-1586733682974-67252066f21c?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: '二号茶园入口', location: '二号茶园-大门', status: 'online', cover: 'https://images.unsplash.com/photo-1596525737525-45668d2c2c06?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: '加工厂车间', location: '加工厂-1号车间', status: 'online', cover: 'https://images.unsplash.com/photo-1616682780766-c40822695c0d?q=80&w=600&auto=format&fit=crop' },
  { id: 4, name: '成品仓库', location: '仓库-A区', status: 'offline', cover: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop' },
];

export default [
  {
    url: '/api/admin/environment/iot',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: sensorData };
    },
  },
  {
    url: '/api/admin/environment/warning',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: warningData };
    },
  },
  {
    url: '/api/admin/environment/cameras',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: cameraData };
    },
  },
] as MockMethod[];

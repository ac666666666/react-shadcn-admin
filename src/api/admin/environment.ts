import request from '@/utils/request';

export interface SensorData {
  id: number;
  device: string;
  type: 'temperature' | 'humidity' | 'soil' | 'light' | 'camera';
  value: string;
  unit: string;
  location: string;
  status: 'online' | 'offline' | 'warning';
  lastUpdate: string;
}

export interface WarningRecord {
  id: number;
  type: string;
  level: 'red' | 'orange' | 'yellow' | 'blue';
  time: string;
  message: string;
  location: string;
  status: 'active' | 'resolved';
}

export interface CameraData {
  id: number;
  name: string;
  location: string;
  status: 'online' | 'offline';
  cover: string; // URL for the preview image
}

// 获取IoT设备数据
export const getIotData = () => {
  return request<any, { code: number; data: SensorData[]; message: string }>({
    url: '/admin/environment/iot',
    method: 'get',
  });
};

// 获取预警信息
export const getWarningData = () => {
  return request<any, { code: number; data: WarningRecord[]; message: string }>({
    url: '/admin/environment/warning',
    method: 'get',
  });
};

// 获取监控摄像头列表
export const getCameraList = () => {
  return request<any, { code: number; data: CameraData[]; message: string }>({
    url: '/admin/environment/cameras',
    method: 'get',
  });
};

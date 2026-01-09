import request from '@/utils/request';

export interface User {
  id: number;
  name: string;
  role: 'admin' | 'farmer' | 'processor' | 'manager';
  org: string;
  phone: string;
  status: 'active' | 'inactive';
}

export interface Device {
  id: number;
  name: string;
  type: 'sensor' | 'camera' | 'drone';
  location: string;
  status: 'online' | 'offline' | 'malfunction';
  lastActive: string;
  battery?: number;
}

export interface TeaCategory {
  id: number;
  name: string;
  processTemplate: string[]; // e.g., ['Killing', 'Rolling', 'Drying']
}

export interface WarningRule {
  id: number;
  name: string;
  metric: string;
  condition: '>' | '<' | '=' | '>=' | '<=';
  threshold: number;
  unit: string;
  enabled: boolean;
}

// 获取用户/组织列表
export const getUsers = () => {
  return request<any, { code: number; data: User[]; message: string }>({
    url: '/admin/system/users',
    method: 'get',
  });
};

// 获取设备列表
export const getDevices = () => {
  return request<any, { code: number; data: Device[]; message: string }>({
    url: '/admin/system/devices',
    method: 'get',
  });
};

// 获取系统设置
export const getSettings = () => {
  return request<any, { code: number; data: { categories: TeaCategory[]; rules: WarningRule[] }; message: string }>({
    url: '/admin/system/settings',
    method: 'get',
  });
};

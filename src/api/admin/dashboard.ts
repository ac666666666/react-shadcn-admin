import request from '@/utils/request';

export interface DashboardOverview {
  totalArea: number;
  activeSensors: number;
  dailyYield: number;
  pendingTasks: number;
}

export interface TaskItem {
  id: number;
  title: string;
  status: 'pending' | 'processing' | 'completed';
  type: 'farming' | 'processing' | 'picking' | 'maintenance';
  date: string;
}

// 获取看板概览数据
export const getDashboardOverview = () => {
  return request<any, { code: number; data: DashboardOverview; message: string }>({
    url: '/admin/dashboard/overview',
    method: 'get',
  });
};

// 获取待办任务列表
export const getDashboardTasks = () => {
  return request<any, { code: number; data: TaskItem[]; message: string }>({
    url: '/admin/dashboard/tasks',
    method: 'get',
  });
};

import { MockMethod } from 'vite-plugin-mock';

export default [
  {
    url: '/api/admin/dashboard/overview',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'ok',
        data: {
          totalArea: 1200, // 茶园总面积
          activeSensors: 45, // 在线传感器
          dailyYield: 350, // 今日产量
          pendingTasks: 12, // 待办任务
        },
      };
    },
  },
  {
    url: '/api/admin/dashboard/tasks',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'ok',
        data: [
          { id: 1, title: '东区施肥任务', status: 'pending', type: 'farming', date: '2024-03-20' },
          { id: 2, title: '西区除虫任务', status: 'processing', type: 'farming', date: '2024-03-21' },
          { id: 3, title: '南区采摘任务', status: 'completed', type: 'picking', date: '2024-03-19' },
          { id: 4, title: '一号车间设备检修', status: 'pending', type: 'maintenance', date: '2024-03-22' },
          { id: 5, title: '红茶发酵工单确认', status: 'pending', type: 'processing', date: '2024-03-22' },
        ],
      };
    },
  }
] as MockMethod[];

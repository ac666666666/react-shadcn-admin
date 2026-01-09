import { MockMethod } from 'vite-plugin-mock';

const archives = [
  { id: 1, name: '一号茶园', type: '龙井43号', area: 150, manager: '张三' },
  { id: 2, name: '二号茶园', type: '白茶', area: 200, manager: '李四' },
  { id: 3, name: '三号茶园', type: '铁观音', area: 120, manager: '王五' },
];

const inputs = [
  { id: 1, name: '复合肥(N-P-K)', category: 'fertilizer', stock: 500, unit: 'kg', warningLevel: 100, status: 'normal', lastRestock: '2024-03-01' },
  { id: 2, name: '有机肥', category: 'fertilizer', stock: 1200, unit: 'kg', warningLevel: 200, status: 'normal', lastRestock: '2024-02-15' },
  { id: 3, name: '除虫菊酯', category: 'pesticide', stock: 20, unit: 'L', warningLevel: 50, status: 'low', lastRestock: '2023-12-10' }, // Low stock example
  { id: 4, name: '采茶篮', category: 'tool', stock: 150, unit: '个', warningLevel: 20, status: 'normal', lastRestock: '2024-01-20' },
];

const plans = [
  { id: 1, type: '春季追肥', plotName: '一号茶园', date: '2024-03-25', status: 'pending', responsiblePerson: '张三', description: '施用复合肥，每亩20kg' },
  { id: 2, type: '病虫害防治', plotName: '二号茶园', date: '2024-03-26', status: 'pending', responsiblePerson: '李四', description: '预防小绿叶蝉，喷洒生物农药' },
  { id: 3, type: '修剪', plotName: '三号茶园', date: '2024-03-20', status: 'completed', responsiblePerson: '王五', description: '轻修剪，整理树冠' },
];

const picking = [
  { id: 1, batchId: 'B20240322-001', plotName: '一号茶园', date: '2024-03-22 08:30', weight: 45.5, grade: 'A', picker: '采茶组A', status: 'processing' },
  { id: 2, batchId: 'B20240322-002', plotName: '二号茶园', date: '2024-03-22 09:00', weight: 62.0, grade: 'B', picker: '采茶组B', status: 'collected' },
  { id: 3, batchId: 'B20240321-005', plotName: '一号茶园', date: '2024-03-21 16:00', weight: 38.2, grade: 'A', picker: '采茶组A', status: 'finished' },
];

export default [
  {
    url: '/api/admin/planting/archives',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: archives };
    },
  },
  {
    url: '/api/admin/planting/inputs',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: inputs };
    },
  },
  {
    url: '/api/admin/planting/plans',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: plans };
    },
  },
  {
    url: '/api/admin/planting/picking',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: picking };
    },
  },
] as MockMethod[];

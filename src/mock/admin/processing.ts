import { MockMethod } from 'vite-plugin-mock';

const purchases = [
  { id: 1, source: '李大伯(农户)', batchId: 'P-20240322-001', weight: 50.5, price: 120, totalCost: 6060, grade: '特级', date: '2024-03-22 09:30', status: 'stored' },
  { id: 2, source: '一号茶园', batchId: 'B20240322-001', weight: 45.5, price: 0, totalCost: 0, grade: 'A级', date: '2024-03-22 08:30', status: 'stored' }, // Linked to Picking
  { id: 3, source: '王家村合作社', batchId: 'P-20240322-002', weight: 200, price: 80, totalCost: 16000, grade: '一级', date: '2024-03-22 10:15', status: 'pending_check' },
];

const production = [
  { id: 1, orderNo: 'MO-20240322-01', productName: '明前龙井', sourceBatchIds: ['P-20240322-001', 'B20240322-001'], stage: 'fixing', startTime: '2024-03-22 10:00', estimatedOutput: 20, status: 'processing', progress: 45 },
  { id: 2, orderNo: 'MO-20240322-02', productName: '特级红茶', sourceBatchIds: ['P-20240321-005'], stage: 'drying', startTime: '2024-03-21 14:00', estimatedOutput: 45, status: 'processing', progress: 80 },
  { id: 3, orderNo: 'MO-20240320-05', productName: '白毫银针', sourceBatchIds: [], stage: 'packaging', startTime: '2024-03-20 09:00', estimatedOutput: 100, status: 'completed', progress: 100, targetBatchNo: 'PROD-20240320-05' },
];

const storage = [
  { id: 1, productName: '明前龙井礼盒', batchNo: 'PROD-20240320-01', quantity: 500, unit: '盒', location: '成品库-A01', category: 'green_tea', productionDate: '2024-03-20', status: 'normal' },
  { id: 2, productName: '特级红茶散装', batchNo: 'PROD-20240318-03', quantity: 1200, unit: 'kg', location: '成品库-B05', category: 'black_tea', productionDate: '2024-03-18', status: 'normal' },
  { id: 3, productName: '陈年白茶', batchNo: 'PROD-20200501-01', quantity: 50, unit: '饼', location: '恒温库-C02', category: 'white_tea', productionDate: '2020-05-01', status: 'low_stock' },
];

export default [
  {
    url: '/api/admin/processing/purchase',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: purchases };
    },
  },
  {
    url: '/api/admin/processing/production',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: production };
    },
  },
  {
    url: '/api/admin/processing/storage',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: storage };
    },
  },
] as MockMethod[];

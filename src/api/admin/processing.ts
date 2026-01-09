import request from '@/utils/request';

export interface PurchaseRecord {
  id: number;
  source: string; // Farmer name or 'Self-owned Garden'
  batchId: string;
  weight: number;
  price: number;
  totalCost: number;
  grade: string;
  date: string;
  status: 'pending_check' | 'stored' | 'rejected';
}

export interface ProductionOrder {
  id: number;
  orderNo: string;
  productName: string;
  sourceBatchIds: string[]; // Linked source batches
  stage: 'withering' | 'fixing' | 'rolling' | 'drying' | 'packaging'; // 萎凋/杀青/揉捻/干燥/包装
  startTime: string;
  estimatedOutput: number;
  status: 'processing' | 'completed' | 'paused';
  progress: number; // 0-100
  targetBatchNo?: string; // Generated batch number upon completion
}

export interface StorageItem {
  id: number;
  productName: string;
  batchNo: string;
  quantity: number;
  unit: string;
  location: string;
  category: 'green_tea' | 'black_tea' | 'white_tea';
  productionDate: string;
  status: 'normal' | 'low_stock' | 'expiring';
}

// 获取鲜叶收购记录
export const getPurchaseRecords = () => {
  return request<any, { code: number; data: PurchaseRecord[]; message: string }>({
    url: '/admin/processing/purchase',
    method: 'get',
  });
};

// 获取生产工单列表
export const getProductionOrders = () => {
  return request<any, { code: number; data: ProductionOrder[]; message: string }>({
    url: '/admin/processing/production',
    method: 'get',
  });
};

// 获取成品库存列表
export const getStorageList = () => {
  return request<any, { code: number; data: StorageItem[]; message: string }>({
    url: '/admin/processing/storage',
    method: 'get',
  });
};

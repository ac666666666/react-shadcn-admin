import request from '@/utils/request';

export interface TeaArchive {
  id: number;
  name: string;
  type: string;
  area: number;
  manager: string;
}

export interface InputMaterial {
  id: number;
  name: string;
  category: 'fertilizer' | 'pesticide' | 'tool';
  stock: number;
  unit: string;
  warningLevel: number; // Low stock warning threshold
  status: 'normal' | 'low';
  lastRestock: string;
}

export interface FarmingPlan {
  id: number;
  type: string;
  plotName: string;
  date: string;
  status: 'pending' | 'processing' | 'completed';
  responsiblePerson: string;
  description: string;
}

export interface PickingRecord {
  id: number;
  batchId: string; // Critical for traceability
  plotName: string;
  date: string;
  weight: number;
  grade: 'A' | 'B' | 'C'; // Special, First, Second class
  picker: string;
  status: 'collected' | 'processing' | 'finished'; // Collected from field -> In factory -> Finished
}

// 获取茶园档案列表
export const getTeaArchives = () => {
  return request<any, { code: number; data: TeaArchive[]; message: string }>({
    url: '/admin/planting/archives',
    method: 'get',
  });
};

// 获取投入品库存列表
export const getInputsList = () => {
  return request<any, { code: number; data: InputMaterial[]; message: string }>({
    url: '/admin/planting/inputs',
    method: 'get',
  });
};

// 获取农事计划列表
export const getFarmingPlans = () => {
  return request<any, { code: number; data: FarmingPlan[]; message: string }>({
    url: '/admin/planting/plans',
    method: 'get',
  });
};

// 获取采摘记录列表
export const getPickingRecords = () => {
  return request<any, { code: number; data: PickingRecord[]; message: string }>({
    url: '/admin/planting/picking',
    method: 'get',
  });
};

import request from '@/utils/request';

export interface TraceEvent {
  stage: 'planting' | 'farming' | 'picking' | 'processing' | 'testing' | 'storage';
  title: string;
  date: string;
  location: string;
  operator: string;
  details: string;
  hash?: string; // Blockchain hash
}

export interface TraceRecord {
  id: number;
  traceCode: string; // Traceability code (QR code content)
  productName: string;
  batchNo: string; // Linked production batch
  coverImage: string;
  timeline: TraceEvent[];
  blockchainInfo: {
    txHash: string;
    blockHeight: number;
    timestamp: string;
    status: 'verified' | 'pending';
  };
}

export interface InspectionRecord {
  id: number;
  batchNo: string;
  productName: string;
  type: 'pesticide' | 'sensory'; // 农残快检 | 感官审评
  date: string;
  inspector: string;
  result: 'pass' | 'fail' | 'excellent' | 'good';
  score?: number; // For sensory
  reportFile?: string;
  items: {
    name: string;
    value: string;
    standard: string;
    status: 'pass' | 'fail';
  }[];
}

// 获取溯源记录列表
export const getTraceRecords = (params?: { query?: string }) => {
  return request<any, { code: number; data: TraceRecord[]; message: string }>({
    url: '/admin/quality/trace',
    method: 'get',
    params,
  });
};

// 获取质检记录列表
export const getInspectionRecords = (params?: { type?: string }) => {
  return request<any, { code: number; data: InspectionRecord[]; message: string }>({
    url: '/admin/quality/inspection',
    method: 'get',
    params,
  });
};

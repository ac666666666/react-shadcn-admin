import request from '@/utils/request';

export interface Order {
  id: number;
  orderNo: string;
  customerName: string;
  distributorId?: number; // Optional link to distributor
  amount: number;
  status: 'pending_payment' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  date: string;
  items: {
    productName: string;
    quantity: number;
    price: number;
    traceCode?: string; // Optional link to traceability
  }[];
  shippingAddress: string;
}

export interface Distributor {
  id: number;
  name: string;
  contact: string;
  phone: string;
  region: string;
  contractStatus: 'active' | 'expired' | 'pending';
  creditLimit: number;
  usedCredit: number;
  level: 'diamond' | 'gold' | 'silver';
}

export interface LogisticsInfo {
  id: number;
  orderNo: string;
  company: string;
  trackingNo: string;
  status: 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception';
  currentLocation: string;
  estimatedDelivery: string;
  vehiclePlate?: string; // GPS tracking link
  driver?: string;
  phone?: string;
  timeline: {
    time: string;
    status: string;
    location: string;
  }[];
}

export interface PackagingMaterial {
  id: number;
  name: string;
  type: 'box' | 'bag' | 'label' | 'tin';
  stock: number;
  unit: string;
  threshold: number;
  lastRestocked: string;
}

// 获取订单列表
export const getOrders = (params?: { status?: string }) => {
  return request<any, { code: number; data: Order[]; message: string }>({
    url: '/admin/supply/orders',
    method: 'get',
    params,
  });
};

// 获取经销商列表
export const getDistributors = () => {
  return request<any, { code: number; data: Distributor[]; message: string }>({
    url: '/admin/supply/distributors',
    method: 'get',
  });
};

// 获取物流信息列表
export const getLogisticsList = () => {
  return request<any, { code: number; data: LogisticsInfo[]; message: string }>({
    url: '/admin/supply/logistics',
    method: 'get',
  });
};

// 获取包材库存
export const getPackagingStock = () => {
  return request<any, { code: number; data: PackagingMaterial[]; message: string }>({
    url: '/admin/supply/packaging',
    method: 'get',
  });
};

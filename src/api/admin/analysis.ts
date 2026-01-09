import request from '@/utils/request';

export interface ProductionData {
  yieldTrend: {
    dates: string[];
    series: { name: string; data: number[] }[];
  };
  costBenefit: {
    labels: string[];
    cost: number[];
    revenue: number[];
    roi: number; // %
  };
}

export interface QualityData {
  correlation: {
    temperature: number[]; // X axis
    score: number[]; // Y axis
  }[];
  pestAnalysis: {
    month: string;
    pestType: string;
    count: number;
  }[];
}

export interface MarketData {
  regionalPrices: {
    region: string;
    price: number;
    trend: 'up' | 'down' | 'stable';
    changeRate: number;
  }[];
  salesForecast: {
    dates: string[];
    actual: number[];
    predicted: number[];
  };
}

// 获取生产分析数据
export const getProductionAnalysis = () => {
  return request<any, { code: number; data: ProductionData; message: string }>({
    url: '/admin/analysis/production',
    method: 'get',
  });
};

// 获取品质分析数据
export const getQualityAnalysis = () => {
  return request<any, { code: number; data: QualityData; message: string }>({
    url: '/admin/analysis/quality',
    method: 'get',
  });
};

// 获取市场分析数据
export const getMarketAnalysis = () => {
  return request<any, { code: number; data: MarketData; message: string }>({
    url: '/admin/analysis/market',
    method: 'get',
  });
};

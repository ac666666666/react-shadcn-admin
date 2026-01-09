import { MockMethod } from 'vite-plugin-mock';

const productionData = {
  yieldTrend: {
    dates: ['2023-Q1', '2023-Q2', '2023-Q3', '2023-Q4', '2024-Q1'],
    series: [
      { name: '一号茶园', data: [120, 132, 101, 134, 190] },
      { name: '二号茶园', data: [220, 182, 191, 234, 290] },
      { name: '三号茶园', data: [150, 232, 201, 154, 190] }
    ]
  },
  costBenefit: {
    labels: ['一号茶园', '二号茶园', '三号茶园', '四号茶园'],
    cost: [3000, 4500, 2800, 3200], // per mu
    revenue: [8000, 9500, 7800, 8500],
    roi: 165 // average ROI %
  }
};

const qualityData = {
  correlation: Array.from({ length: 50 }, () => ({
    temperature: 18 + Math.random() * 10, // 18-28 degrees
    score: 80 + Math.random() * 20 // 80-100 score
  })).sort((a, b) => a.temperature - b.temperature),
  pestAnalysis: [
    { month: '1月', pestType: '茶小绿叶蝉', count: 12 },
    { month: '2月', pestType: '茶小绿叶蝉', count: 15 },
    { month: '3月', pestType: '茶小绿叶蝉', count: 45 },
    { month: '4月', pestType: '茶小绿叶蝉', count: 120 },
    { month: '5月', pestType: '茶小绿叶蝉', count: 80 },
    { month: '6月', pestType: '茶尺蠖', count: 50 },
    { month: '7月', pestType: '茶尺蠖', count: 90 },
    { month: '8月', pestType: '茶尺蠖', count: 110 },
  ]
};

const marketData = {
  regionalPrices: [
    { region: '华东', price: 680, trend: 'up', changeRate: 5.2 },
    { region: '华南', price: 520, trend: 'down', changeRate: -2.1 },
    { region: '华中', price: 480, trend: 'stable', changeRate: 0.5 },
    { region: '西南', price: 450, trend: 'up', changeRate: 3.8 },
    { region: '华北', price: 750, trend: 'up', changeRate: 6.5 },
  ],
  salesForecast: {
    dates: ['2024-04', '2024-05', '2024-06', '2024-07', '2024-08', '2024-09'],
    actual: [120, 132, 101, 134, 90, 230],
    predicted: [125, 135, 110, 140, 100, 240] // Slight variance
  }
};

export default [
  {
    url: '/api/admin/analysis/production',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: productionData };
    },
  },
  {
    url: '/api/admin/analysis/quality',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: qualityData };
    },
  },
  {
    url: '/api/admin/analysis/market',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: marketData };
    },
  },
] as MockMethod[];

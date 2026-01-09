import { MockMethod } from 'vite-plugin-mock';

const orders = [
  {
    id: 1,
    orderNo: 'ORD-20240322-001',
    customerName: '张三',
    amount: 1280,
    status: 'shipped',
    date: '2024-03-22 10:30',
    items: [
      { productName: '明前龙井礼盒', quantity: 2, price: 640, traceCode: 'TC-20240320-8821' }
    ],
    shippingAddress: '浙江省杭州市西湖区...'
  },
  {
    id: 2,
    orderNo: 'ORD-20240322-002',
    customerName: '李四',
    distributorId: 1,
    amount: 56000,
    status: 'processing',
    date: '2024-03-22 11:15',
    items: [
      { productName: '特级红茶散装', quantity: 100, price: 560, traceCode: 'TC-20240318-5532' }
    ],
    shippingAddress: '上海市浦东新区...'
  },
  {
    id: 3,
    orderNo: 'ORD-20240321-005',
    customerName: '王五',
    amount: 320,
    status: 'completed',
    date: '2024-03-21 15:45',
    items: [
      { productName: '白毫银针体验装', quantity: 1, price: 320 }
    ],
    shippingAddress: '江苏省南京市...'
  }
];

const distributors = [
  {
    id: 1,
    name: '上海茗茶行',
    contact: '陈经理',
    phone: '13800138000',
    region: '华东区',
    contractStatus: 'active',
    creditLimit: 100000,
    usedCredit: 56000,
    level: 'gold'
  },
  {
    id: 2,
    name: '北京老舍茶馆',
    contact: '刘经理',
    phone: '13900139000',
    region: '华北区',
    contractStatus: 'active',
    creditLimit: 200000,
    usedCredit: 12000,
    level: 'diamond'
  },
  {
    id: 3,
    name: '广州南方茶叶',
    contact: '黄经理',
    phone: '13700137000',
    region: '华南区',
    contractStatus: 'expired',
    creditLimit: 50000,
    usedCredit: 0,
    level: 'silver'
  }
];

const logistics = [
  {
    id: 1,
    orderNo: 'ORD-20240322-001',
    company: '顺丰速运',
    trackingNo: 'SF1234567890',
    status: 'in_transit',
    currentLocation: '杭州转运中心',
    estimatedDelivery: '2024-03-23',
    vehiclePlate: '浙A·88888',
    driver: '王师傅',
    phone: '13600000000',
    timeline: [
      { time: '2024-03-22 14:00', status: '已揽收', location: '杭州西湖网点' },
      { time: '2024-03-22 16:30', status: '运输中', location: '杭州转运中心' }
    ]
  },
  {
    id: 2,
    orderNo: 'ORD-20240321-005',
    company: '京东物流',
    trackingNo: 'JD0987654321',
    status: 'delivered',
    currentLocation: '已签收',
    estimatedDelivery: '2024-03-22',
    timeline: [
      { time: '2024-03-21 18:00', status: '已揽收', location: '杭州仓' },
      { time: '2024-03-22 09:00', status: '派送中', location: '南京鼓楼站点' },
      { time: '2024-03-22 11:30', status: '已签收', location: '用户签收' }
    ]
  }
];

const packaging = [
  {
    id: 1,
    name: '龙井礼盒空盒',
    type: 'box',
    stock: 450,
    unit: '个',
    threshold: 100,
    lastRestocked: '2024-03-01'
  },
  {
    id: 2,
    name: '真空包装袋(100g)',
    type: 'bag',
    stock: 2500,
    unit: '个',
    threshold: 500,
    lastRestocked: '2024-02-15'
  },
  {
    id: 3,
    name: '防伪追溯标签',
    type: 'label',
    stock: 80,
    unit: '卷',
    threshold: 100,
    lastRestocked: '2023-12-20'
  }
];

export default [
  {
    url: '/api/admin/supply/orders',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: orders };
    },
  },
  {
    url: '/api/admin/supply/distributors',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: distributors };
    },
  },
  {
    url: '/api/admin/supply/logistics',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: logistics };
    },
  },
  {
    url: '/api/admin/supply/packaging',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: packaging };
    },
  },
] as MockMethod[];

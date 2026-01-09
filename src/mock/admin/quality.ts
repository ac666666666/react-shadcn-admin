import { MockMethod } from 'vite-plugin-mock';

const traceRecords = [
  {
    id: 1,
    traceCode: 'TC-20240320-8821',
    productName: '明前龙井礼盒',
    batchNo: 'PROD-20240320-01',
    coverImage: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=300&auto=format&fit=crop',
    blockchainInfo: {
      txHash: '0x7f9a...3b2d',
      blockHeight: 12849201,
      timestamp: '2024-03-21 14:30:00',
      status: 'verified',
    },
    timeline: [
      {
        stage: 'planting',
        title: '茶树种植',
        date: '2020-03-15',
        location: '一号茶园-A区',
        operator: '李大伯',
        details: '品种：龙井43号，树龄：4年',
        hash: '0x1a2b...3c4d'
      },
      {
        stage: 'farming',
        title: '春季施肥',
        date: '2024-02-10',
        location: '一号茶园-A区',
        operator: '张技术员',
        details: '施用有机肥 500kg',
        hash: '0x5e6f...7g8h'
      },
      {
        stage: 'picking',
        title: '鲜叶采摘',
        date: '2024-03-20 08:30',
        location: '一号茶园-A区',
        operator: '采茶队一组',
        details: '一芽一叶，特级鲜叶 50kg',
        hash: '0x9i0j...1k2l'
      },
      {
        stage: 'processing',
        title: '加工生产',
        date: '2024-03-20 10:00',
        location: '第一加工车间',
        operator: '王师傅',
        details: '杀青温度 220℃，揉捻时间 45min',
        hash: '0x3m4n...5o6p'
      },
      {
        stage: 'testing',
        title: '品质检测',
        date: '2024-03-21 09:00',
        location: '质检中心',
        operator: '赵质检',
        details: '农残检测合格，感官评审：特级',
        hash: '0x7q8r...9s0t'
      },
      {
        stage: 'storage',
        title: '成品入库',
        date: '2024-03-21 14:00',
        location: '成品库-A01',
        operator: '仓储部',
        details: '入库数量 500盒',
        hash: '0x1u2v...3w4x'
      }
    ]
  },
  {
    id: 2,
    traceCode: 'TC-20240318-5532',
    productName: '特级红茶散装',
    batchNo: 'PROD-20240318-03',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=300&auto=format&fit=crop',
    blockchainInfo: {
      txHash: '0x8a9b...4c3e',
      blockHeight: 12845100,
      timestamp: '2024-03-19 16:20:00',
      status: 'verified',
    },
    timeline: [
      {
        stage: 'planting',
        title: '茶树种植',
        date: '2019-04-10',
        location: '二号茶园-B区',
        operator: '王家村合作社',
        details: '品种：金萱，树龄：5年',
        hash: '0x2b3c...4d5e'
      },
      {
        stage: 'picking',
        title: '鲜叶采摘',
        date: '2024-03-18 07:00',
        location: '二号茶园-B区',
        operator: '李阿姨',
        details: '一芽二叶，一级鲜叶 120kg',
        hash: '0x6f7g...8h9i'
      },
      {
        stage: 'processing',
        title: '红茶发酵',
        date: '2024-03-18 13:00',
        location: '第二加工车间',
        operator: '刘师傅',
        details: '发酵室温度 28℃，湿度 95%，时间 4h',
        hash: '0x0j1k...2l3m'
      },
       {
        stage: 'testing',
        title: '出厂检验',
        date: '2024-03-19 10:00',
        location: '质检中心',
        operator: '钱质检',
        details: '水分 5.5%，符合标准',
        hash: '0x4n5o...6p7q'
      }
    ]
  }
];

const inspectionRecords = [
  {
    id: 1,
    batchNo: 'PROD-20240320-01',
    productName: '明前龙井',
    type: 'pesticide',
    date: '2024-03-21',
    inspector: '赵质检',
    result: 'pass',
    reportFile: 'report-20240320-01.pdf',
    items: [
      { name: 'DDT', value: '未检出', standard: '≤0.2 mg/kg', status: 'pass' },
      { name: '六六六', value: '未检出', standard: '≤0.2 mg/kg', status: 'pass' },
      { name: '铅', value: '0.5 mg/kg', standard: '≤5.0 mg/kg', status: 'pass' }
    ]
  },
  {
    id: 2,
    batchNo: 'PROD-20240320-01',
    productName: '明前龙井',
    type: 'sensory',
    date: '2024-03-21',
    inspector: '孙大师',
    result: 'excellent',
    score: 96,
    items: [
      { name: '外形', value: '扁平光滑挺直', standard: '扁平光滑', status: 'pass' },
      { name: '汤色', value: '嫩绿明亮', standard: '嫩绿明亮', status: 'pass' },
      { name: '香气', value: '清香持久', standard: '清香', status: 'pass' },
      { name: '滋味', value: '鲜爽甘醇', standard: '鲜爽', status: 'pass' },
      { name: '叶底', value: '嫩绿成朵', standard: '嫩绿', status: 'pass' }
    ]
  },
  {
    id: 3,
    batchNo: 'PROD-20240318-03',
    productName: '特级红茶',
    type: 'pesticide',
    date: '2024-03-19',
    inspector: '钱质检',
    result: 'pass',
    reportFile: 'report-20240318-03.pdf',
    items: [
      { name: '氰戊菊酯', value: '0.01 mg/kg', standard: '≤0.1 mg/kg', status: 'pass' },
      { name: '联苯菊酯', value: '未检出', standard: '≤5.0 mg/kg', status: 'pass' }
    ]
  },
  {
    id: 4,
    batchNo: 'PROD-20240320-05',
    productName: '白毫银针',
    type: 'sensory',
    date: '2024-03-20',
    inspector: '孙大师',
    result: 'excellent',
    score: 98,
    items: [
      { name: '外形', value: '芽头肥壮', standard: '肥壮', status: 'pass' },
      { name: '汤色', value: '杏黄明亮', standard: '杏黄', status: 'pass' },
      { name: '香气', value: '毫香显', standard: '毫香', status: 'pass' }
    ]
  }
];

export default [
  {
    url: '/api/admin/quality/trace',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: traceRecords };
    },
  },
  {
    url: '/api/admin/quality/inspection',
    method: 'get',
    response: () => {
      return { code: 200, message: 'ok', data: inspectionRecords };
    },
  },
] as MockMethod[];

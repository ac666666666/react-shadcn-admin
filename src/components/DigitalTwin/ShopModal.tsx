import React, { memo } from 'react';
import { Modal, message } from 'antd';
import { ShoppingOutlined, CloudOutlined, ExperimentOutlined, ToolOutlined } from '@ant-design/icons';
import type { Inventory } from './types';

export const ShopModal = memo(({ 
  visible, 
  onClose, 
  money, 
  setMoney, 
  inventory, 
  setInventory 
}: { 
  visible: boolean, 
  onClose: () => void, 
  money: number, 
  setMoney: (m: number) => void,
  inventory: Inventory,
  setInventory: (i: Inventory) => void
}) => {
  const items = [
    { id: 'seed_longjing', name: '龙井种子', price: 10, icon: <CloudOutlined />, type: 'seed', amount: 1 },
    { id: 'seed_tieguanyin', name: '铁观音种子', price: 20, icon: <CloudOutlined />, type: 'seed', amount: 1 },
    { id: 'seed_baihao', name: '白毫种子', price: 30, icon: <CloudOutlined />, type: 'seed', amount: 1 },
    { id: 'water_refill', name: '大桶水 (5000mL)', price: 50, icon: <ExperimentOutlined />, type: 'water', amount: 5000 },
    { id: 'shovel_repair', name: '铲子修复包', price: 100, icon: <ToolOutlined />, type: 'repair', amount: 100 },
  ];

  const handleBuy = (item: any) => {
    if (money >= item.price) {
      // Check limits
      if (item.type === 'repair' && inventory.shovelDurability >= 100) {
        message.warning('铲子完好无损，无需修复');
        return;
      }

      setMoney(money - item.price);
      
      const newInventory = { ...inventory };
      if (item.type === 'seed') {
        const seedType = item.id.split('_')[1] as keyof typeof inventory.seeds;
        newInventory.seeds[seedType] += item.amount;
      } else if (item.type === 'water') {
        newInventory.water += item.amount;
      } else if (item.type === 'repair') {
        newInventory.shovelDurability = Math.min(100, newInventory.shovelDurability + item.amount);
      }
      setInventory(newInventory);
      
      message.success(`购买成功：${item.name}`);
    } else {
      message.error('资金不足');
    }
  };

  return (
    <Modal
      title={<span><ShoppingOutlined /> 茶园商城</span>}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      styles={{ body: { background: '#f0f2f5', padding: '20px' } }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
        {items.map(item => (
          <div key={item.id} style={{ 
            background: '#fff', 
            padding: '15px', 
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ 
                width: '40px', height: '40px', 
                background: '#e6f7ff', 
                borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#1890ff', fontSize: '20px'
              }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontWeight: 'bold', color: '#333' }}>{item.name}</div>
                <div style={{ fontSize: '12px', color: '#999' }}>售价: {item.price} G</div>
              </div>
            </div>
            <button 
              onClick={() => handleBuy(item)}
              style={{
                background: money >= item.price ? '#52c41a' : '#d9d9d9',
                color: '#fff',
                border: 'none',
                padding: '5px 15px',
                borderRadius: '15px',
                cursor: money >= item.price ? 'pointer' : 'not-allowed'
              }}
            >
              购买
            </button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px', textAlign: 'right', fontWeight: 'bold', fontSize: '16px' }}>
        当前资金: <span style={{ color: '#faad14' }}>{money} G</span>
      </div>
    </Modal>
  );
});

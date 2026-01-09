import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOrders, getDistributors, type Order, type Distributor } from '@/api/admin/supply';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, Users, Phone, Truck, CreditCard, UserCheck, CalendarDays, Package, MapPin, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [distributors, setDistributors] = useState<Distributor[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, distRes] = await Promise.all([getOrders(), getDistributors()]);
        if (ordersRes.code === 200) setOrders(ordersRes.data);
        if (distRes.code === 200) setDistributors(distRes.data);
      } catch (error) {
        console.error('Failed to fetch sales data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">已完成</span>;
      case 'shipped': return <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">已发货</span>;
      case 'processing': return <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">处理中</span>;
      case 'cancelled': return <span className="text-xs px-2 py-0.5 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20">已取消</span>;
      default: return <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">待付款</span>;
    }
  };

  return (
    <div className="space-y-8">
      {/* 订单管理 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-blue-100 flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-blue-400" /> 订单管理
          </h2>
          <div className="flex gap-2">
             <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors">
              新建订单
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-blue-200">加载订单数据中...</div>
        ) : (
          <div className="grid gap-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-slate-900/50 border border-blue-900/50 rounded-lg p-4 hover:border-blue-700 transition-all">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-white">{order.orderNo}</span>
                      {getStatusBadge(order.status)}
                    </div>
                    <div className="text-sm text-slate-400 flex items-center gap-4">
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {order.customerName}</span>
                      <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" /> {order.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="text-xs text-slate-500">订单金额</div>
                      <div className="text-lg font-bold text-blue-200">¥{order.amount.toLocaleString()}</div>
                    </div>
                    <button className="px-3 py-1.5 text-sm border border-blue-800 text-blue-300 hover:bg-blue-900/30 rounded transition-colors">
                      查看详情
                    </button>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-blue-900/20 grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm text-slate-300">
                          <span>{item.productName} x {item.quantity}</span>
                          <div className="flex items-center gap-4">
                            <span>¥{item.price * item.quantity}</span>
                            {item.traceCode && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-6 px-2 text-xs text-blue-400 hover:text-blue-300 hover:bg-blue-900/20"
                                onClick={() => navigate(`/admin/quality/traceability?code=${item.traceCode}`)}
                              >
                                <ScanLine className="h-3 w-3 mr-1" />
                                溯源
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                   </div>
                   <div className="text-sm text-slate-400 flex items-start gap-2">
                      <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                      {order.shippingAddress}
                   </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 经销商管理 */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100 flex items-center gap-2">
          <UserCheck className="h-6 w-6 text-purple-400" /> 经销商管理
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {distributors.map((dist) => (
            <Card key={dist.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  {dist.name}
                </CardTitle>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${
                  dist.level === 'diamond' ? 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10' :
                  dist.level === 'gold' ? 'text-amber-400 border-amber-400/30 bg-amber-400/10' :
                  'text-slate-400 border-slate-400/30 bg-slate-400/10'
                }`}>
                  {dist.level === 'diamond' ? '钻石' : dist.level === 'gold' ? '金牌' : '银牌'}
                </span>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center text-xs text-slate-400">
                   <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {dist.contact}</span>
                   <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {dist.phone}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">信用额度</span>
                    <span className="text-blue-200">¥{dist.creditLimit.toLocaleString()}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${dist.usedCredit / dist.creditLimit > 0.8 ? 'bg-red-500' : 'bg-green-500'}`}
                      style={{ width: `${(dist.usedCredit / dist.creditLimit) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>已用: ¥{dist.usedCredit.toLocaleString()}</span>
                    <span>剩余: ¥{(dist.creditLimit - dist.usedCredit).toLocaleString()}</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center">
                   <span className={`text-xs ${dist.contractStatus === 'active' ? 'text-green-400' : 'text-red-400'}`}>
                      {dist.contractStatus === 'active' ? '● 合同正常' : '● 合同过期'}
                   </span>
                   <button className="text-xs text-blue-400 hover:text-blue-300">管理</button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;

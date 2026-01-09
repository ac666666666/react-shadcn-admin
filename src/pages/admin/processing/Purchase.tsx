import React, { useEffect, useState } from 'react';
import { getPurchaseRecords, type PurchaseRecord } from '@/api/admin/processing';
import { Card, CardContent } from "@/components/ui/card";
import { Coins, Scale, CalendarDays, CheckCircle, XCircle, Clock, User } from "lucide-react";

const Purchase = () => {
  const [data, setData] = useState<PurchaseRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getPurchaseRecords();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch purchase records:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">鲜叶收购管理</h2>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors">
          新建收购单
        </button>
      </div>

      {loading ? (
        <div className="text-blue-200">加载收购记录中...</div>
      ) : (
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-lg border border-blue-900/50 bg-slate-900/50 hover:bg-slate-800/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-blue-900/20 text-blue-400">
                  <Coins className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-blue-100">{item.batchId}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      item.status === 'stored' ? 'text-green-500 border-green-500/20 bg-green-500/10' :
                      item.status === 'pending_check' ? 'text-amber-500 border-amber-500/20 bg-amber-500/10' :
                      'text-red-500 border-red-500/20 bg-red-500/10'
                    }`}>
                      {item.status === 'stored' ? '已入库' : item.status === 'pending_check' ? '待质检' : '已拒收'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" /> {item.source}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3 w-3" /> {item.date}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-8 text-sm">
                <div>
                  <div className="text-slate-500 text-xs">重量</div>
                  <div className="text-blue-200 font-medium">{item.weight} kg</div>
                </div>
                <div>
                  <div className="text-slate-500 text-xs">单价</div>
                  <div className="text-blue-200 font-medium">¥{item.price}/kg</div>
                </div>
                <div>
                  <div className="text-slate-500 text-xs">总金额</div>
                  <div className="text-green-400 font-bold">¥{item.totalCost}</div>
                </div>
                <div>
                  <div className="text-slate-500 text-xs">等级</div>
                  <div className="text-amber-400 font-medium">{item.grade}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                 <button className="px-3 py-1 text-sm border border-blue-800 text-blue-300 hover:bg-blue-900/30 rounded transition-colors">
                  详情
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Purchase;

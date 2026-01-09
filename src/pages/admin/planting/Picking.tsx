import React, { useEffect, useState } from 'react';
import { getPickingRecords, type PickingRecord } from '@/api/admin/planting';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Scale, User, QrCode, ArrowRight } from "lucide-react";

const Picking = () => {
  const [data, setData] = useState<PickingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getPickingRecords();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch picking records:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">采摘管理</h2>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors">
          登记采摘
        </button>
      </div>

      {loading ? (
        <div className="text-blue-200">加载采摘记录中...</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.map((item) => (
            <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-slate-300">
                  <QrCode className="h-4 w-4 text-blue-400" />
                  批次: {item.batchId}
                </CardTitle>
                <div className={`text-xs px-2 py-1 rounded-full border ${
                  item.grade === 'A' ? 'text-amber-400 border-amber-400/30 bg-amber-400/10' : 
                  item.grade === 'B' ? 'text-slate-300 border-slate-400/30 bg-slate-400/10' : 
                  'text-slate-500 border-slate-600/30 bg-slate-600/10'
                }`}>
                  {item.grade}级鲜叶
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mt-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-2xl font-bold text-green-400">
                      <Scale className="h-5 w-5" />
                      {item.weight} <span className="text-sm font-normal text-slate-400">kg</span>
                    </div>
                    <div className="text-sm text-slate-400">{item.plotName}</div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-blue-900/30">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" /> {item.picker}
                    </span>
                    <span>{item.date}</span>
                  </div>

                  {item.status === 'collected' && (
                    <div className="flex items-center gap-2 p-2 bg-blue-900/20 rounded text-xs text-blue-300">
                      <ArrowRight className="h-3 w-3 animate-pulse" />
                      等待送往加工厂
                    </div>
                  )}
                   {item.status === 'processing' && (
                    <div className="flex items-center gap-2 p-2 bg-amber-900/20 rounded text-xs text-amber-300">
                      <ArrowRight className="h-3 w-3 animate-pulse" />
                      加工中
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Picking;

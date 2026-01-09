import React, { useEffect, useState } from 'react';
import { getStorageList, type StorageItem } from '@/api/admin/processing';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Warehouse, Package, Calendar, AlertTriangle } from "lucide-react";

const Storage = () => {
  const [data, setData] = useState<StorageItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getStorageList();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch storage list:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">成品仓储管理</h2>
        <div className="flex gap-2">
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors">
            成品入库
          </button>
          <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-md text-sm transition-colors">
            出库发货
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-blue-200">加载库存数据中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((item) => (
            <Card key={item.id} className={`bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all ${
              item.status === 'low_stock' ? 'border-amber-900/50 bg-amber-900/10' : ''
            }`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium truncate pr-2 flex items-center gap-2">
                  <Package className="h-4 w-4 text-blue-400" />
                  {item.productName}
                </CardTitle>
                {item.status === 'low_stock' && (
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                )}
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between mt-2">
                  <div className="text-2xl font-bold">
                    {item.quantity} <span className="text-sm font-normal text-slate-400">{item.unit}</span>
                  </div>
                  <div className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                    {item.location}
                  </div>
                </div>
                
                <div className="mt-4 space-y-2 text-xs text-slate-400">
                  <div className="flex justify-between">
                    <span>批次号:</span>
                    <span className="text-slate-300">{item.batchNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> 生产日期:</span>
                    <span className="text-slate-300">{item.productionDate}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Storage;

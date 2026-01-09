import React, { useEffect, useState } from 'react';
import { getInputsList, type InputMaterial } from '@/api/admin/planting';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Package, AlertTriangle, Syringe, Sprout, Wrench } from "lucide-react";

const Inputs = () => {
  const [data, setData] = useState<InputMaterial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getInputsList();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch inputs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getIcon = (category: string) => {
    switch (category) {
      case 'fertilizer': return <Sprout className="h-5 w-5 text-green-400" />;
      case 'pesticide': return <Syringe className="h-5 w-5 text-red-400" />;
      case 'tool': return <Wrench className="h-5 w-5 text-amber-400" />;
      default: return <Package className="h-5 w-5 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">投入品管理</h2>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors">
          新增入库
        </button>
      </div>

      {loading ? (
        <div className="text-blue-200">加载库存数据中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((item) => (
            <Card key={item.id} className={`bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all ${
              item.status === 'low' ? 'border-red-900/50 bg-red-900/10' : ''
            }`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium truncate pr-2">
                  {item.name}
                </CardTitle>
                {getIcon(item.category)}
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between mt-2">
                  <div className="text-2xl font-bold">
                    {item.stock} <span className="text-sm font-normal text-slate-400">{item.unit}</span>
                  </div>
                  {item.status === 'low' && (
                    <div className="flex items-center gap-1 text-xs text-red-400 bg-red-900/20 px-2 py-1 rounded-full">
                      <AlertTriangle className="h-3 w-3" /> 库存预警
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                   <span>最后入库: {item.lastRestock}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inputs;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductionOrders, type ProductionOrder } from '@/api/admin/processing';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Factory, Cog, Timer, AlertCircle, ClipboardCheck } from "lucide-react";

const Production = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<ProductionOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProductionOrders();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch production orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStageName = (stage: string) => {
    switch (stage) {
      case 'withering': return '萎凋';
      case 'fixing': return '杀青';
      case 'rolling': return '揉捻';
      case 'drying': return '干燥';
      case 'packaging': return '包装';
      default: return stage;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">加工生产管理</h2>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors">
          创建生产工单
        </button>
      </div>

      {loading ? (
        <div className="text-blue-200">加载生产工单中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((item) => (
            <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-slate-300">
                  <Factory className="h-4 w-4 text-blue-400" />
                  {item.orderNo}
                </CardTitle>
                <div className={`text-xs px-2 py-1 rounded-full border ${
                  item.status === 'processing' ? 'text-blue-400 border-blue-400/30 bg-blue-400/10' : 
                  item.status === 'completed' ? 'text-green-400 border-green-400/30 bg-green-400/10' : 
                  'text-amber-500 border-amber-500/30 bg-amber-500/10'
                }`}>
                  {item.status === 'processing' ? '生产中' : item.status === 'completed' ? '已完成' : '暂停'}
                </div>
              </CardHeader>
              <CardContent className="space-y-4 mt-2">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-lg font-bold text-white">{item.productName}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      当前工序: <span className="text-blue-300">{getStageName(item.stage)}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-400">{item.progress}%</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 transition-all duration-1000 ease-out"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>

                <div className="pt-4 border-t border-blue-900/30 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="text-slate-500 flex items-center gap-1">
                      <Timer className="h-3 w-3" /> 开始时间
                    </div>
                    <div className="text-slate-300 mt-1">{item.startTime}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 flex items-center gap-1">
                      <Cog className="h-3 w-3" /> 预计产量
                    </div>
                    <div className="text-slate-300 mt-1">{item.estimatedOutput} kg</div>
                  </div>
                </div>

                {item.status === 'completed' && (
                  <div className="pt-2">
                     <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-blue-900/50 bg-blue-900/20 text-blue-300 hover:bg-blue-900/40 hover:text-white"
                      onClick={() => navigate(`/admin/quality/inspection?batchNo=${item.targetBatchNo || item.orderNo}`)}
                    >
                      <ClipboardCheck className="h-4 w-4 mr-2" />
                      查看质检记录
                    </Button>
                  </div>
                )}
                
                <div className="text-xs text-slate-500">
                  来源批次: {item.sourceBatchIds.join(', ') || '无'}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Production;

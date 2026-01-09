import React, { useEffect, useState } from 'react';
import { getFarmingPlans, type FarmingPlan } from '@/api/admin/planting';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, User, MapPin, CheckCircle, Clock, Timer } from "lucide-react";

const Plan = () => {
  const [data, setData] = useState<FarmingPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getFarmingPlans();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch plans:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'processing': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'pending': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'processing': return <Timer className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '已完成';
      case 'processing': return '进行中';
      case 'pending': return '待执行';
      default: return '未知';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">农事计划与执行</h2>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors">
          发布计划
        </button>
      </div>

      {loading ? (
        <div className="text-blue-200">加载计划列表中...</div>
      ) : (
        <div className="grid gap-4">
          {data.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-lg border border-blue-900/50 bg-slate-900/50 hover:bg-slate-800/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-blue-900/20 text-blue-400">
                  <CalendarDays className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-blue-100">{item.type}</h3>
                    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      {getStatusText(item.status)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">{item.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 md:gap-8 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-500" />
                  {item.plotName}
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-500" />
                  {item.responsiblePerson}
                </div>
                <div className="flex items-center gap-2 min-w-[100px]">
                  <Clock className="h-4 w-4 text-slate-500" />
                  {item.date}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {item.status === 'pending' && (
                  <button className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded transition-colors">
                    开始执行
                  </button>
                )}
                {item.status === 'processing' && (
                  <button className="px-3 py-1 text-sm bg-green-600 hover:bg-green-500 text-white rounded transition-colors">
                    完成任务
                  </button>
                )}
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

export default Plan;

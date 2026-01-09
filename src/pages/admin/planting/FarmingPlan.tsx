import React, { useEffect, useState } from 'react';
import { getFarmingPlans, type FarmingPlan } from '@/api/admin/planting';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, User, ClipboardList, CheckCircle2, Clock, CircleDashed } from "lucide-react";
import { Button } from '@/components/ui/button';

const FarmingPlanPage = () => {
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
        console.error('Failed to fetch farming plans:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">农事计划与执行</h2>
        <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
          <ClipboardList className="h-4 w-4" /> 发布新计划
        </Button>
      </div>

      {loading ? (
        <div className="text-blue-200">加载农事计划中...</div>
      ) : (
        <div className="space-y-4">
          {data.map((item) => (
            <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-full border ${
                      item.status === 'completed' ? 'border-green-500/30 bg-green-500/10 text-green-400' :
                      item.status === 'processing' ? 'border-blue-500/30 bg-blue-500/10 text-blue-400' :
                      'border-amber-500/30 bg-amber-500/10 text-amber-400'
                    }`}>
                      {item.status === 'completed' ? <CheckCircle2 className="h-6 w-6" /> :
                       item.status === 'processing' ? <Clock className="h-6 w-6 animate-pulse" /> :
                       <CircleDashed className="h-6 w-6" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-slate-100">{item.type}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                          {item.plotName}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mb-2">{item.description}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>计划日期: {item.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span>负责人: {item.responsiblePerson}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    {item.status !== 'completed' && (
                      <Button variant="outline" size="sm" className="border-blue-800 text-blue-300 hover:bg-blue-900/30">
                        更新进度
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-200">
                      详情
                    </Button>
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

export default FarmingPlanPage;

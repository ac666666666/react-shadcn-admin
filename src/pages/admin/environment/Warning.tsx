import React, { useEffect, useState } from 'react';
import { getWarningData, type WarningRecord } from '@/api/admin/environment';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, MapPin, Clock, CheckCircle } from "lucide-react";

const Warning = () => {
  const [data, setData] = useState<WarningRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getWarningData();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch warning data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'red': return 'text-red-500 border-red-500/50 bg-red-500/10';
      case 'orange': return 'text-orange-500 border-orange-500/50 bg-orange-500/10';
      case 'yellow': return 'text-yellow-500 border-yellow-500/50 bg-yellow-500/10';
      case 'blue': return 'text-blue-500 border-blue-500/50 bg-blue-500/10';
      default: return 'text-slate-500 border-slate-500/50 bg-slate-500/10';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">灾害预警中心</h2>
      </div>

      {loading ? (
        <div className="text-blue-200">加载预警信息中...</div>
      ) : (
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.id} className={`flex items-start gap-4 p-4 rounded-lg border ${
              item.status === 'active' ? 'bg-slate-900/80 border-blue-900' : 'bg-slate-900/30 border-slate-800 opacity-60'
            }`}>
              <div className={`p-2 rounded-full border ${getLevelColor(item.level)}`}>
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-blue-100">{item.type}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getLevelColor(item.level)}`}>
                    {item.level === 'red' ? '一级预警' : item.level === 'orange' ? '二级预警' : item.level === 'yellow' ? '三级预警' : '四级预警'}
                  </span>
                </div>
                <p className="text-sm text-slate-300">{item.message}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {item.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {item.location}
                  </span>
                </div>
              </div>
              {item.status === 'active' ? (
                 <button className="px-3 py-1 text-xs bg-blue-600 hover:bg-blue-500 text-white rounded-md transition-colors">
                   处理
                 </button>
              ) : (
                <div className="flex items-center gap-1 text-green-500 text-sm">
                  <CheckCircle className="h-4 w-4" /> 已解除
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Warning;

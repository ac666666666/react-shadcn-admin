import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getIotData, type SensorData } from '@/api/admin/environment';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Thermometer, Droplets, Sun, Bug, Activity, Signal, Wifi, Battery, X } from "lucide-react";

const IoT = () => {
  const [data, setData] = useState<SensorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const locationFilter = searchParams.get('location');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getIotData();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch sensor data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'temperature': return <Thermometer className="h-5 w-5 text-red-400" />;
      case 'humidity': return <Droplets className="h-5 w-5 text-blue-400" />;
      case 'soil': return <Activity className="h-5 w-5 text-amber-400" />;
      case 'light': return <Sun className="h-5 w-5 text-yellow-400" />;
      case 'camera': return <Bug className="h-5 w-5 text-green-400" />;
      default: return <Signal className="h-5 w-5 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-blue-100">物联网数据监测</h2>
          {locationFilter && (
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-900/30 border border-blue-800 rounded-full text-sm text-blue-200">
              <span>筛选: {locationFilter}</span>
              <button 
                onClick={() => setSearchParams({})}
                className="hover:text-white transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm text-blue-300">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          设备在线率 92%
        </div>
      </div>

      {loading ? (
        <div className="text-blue-200">加载设备数据中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.filter(item => !locationFilter || item.location.includes(locationFilter)).map((item) => (
            <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-300 truncate pr-2">
                  {item.device}
                </CardTitle>
                {getIcon(item.type)}
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between mt-2">
                  <div className="text-2xl font-bold">
                    {item.value} <span className="text-sm font-normal text-slate-400">{item.unit}</span>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    item.status === 'online' ? 'bg-green-500/20 text-green-400' :
                    item.status === 'warning' ? 'bg-red-500/20 text-red-400' :
                    'bg-slate-500/20 text-slate-400'
                  }`}>
                    {item.status === 'online' ? '在线' : item.status === 'warning' ? '告警' : '离线'}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Wifi className="h-3 w-3" /> {item.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Battery className="h-3 w-3" /> 100%
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default IoT;

import React, { useEffect, useState } from 'react';
import { getLogisticsList, getPackagingStock, type LogisticsInfo, type PackagingMaterial } from '@/api/admin/supply';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Package, MapPin, Clock, AlertTriangle, Printer } from "lucide-react";

const Logistics = () => {
  const [logistics, setLogistics] = useState<LogisticsInfo[]>([]);
  const [packaging, setPackaging] = useState<PackagingMaterial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [logRes, packRes] = await Promise.all([getLogisticsList(), getPackagingStock()]);
        if (logRes.code === 200) setLogistics(logRes.data);
        if (packRes.code === 200) setPackaging(packRes.data);
      } catch (error) {
        console.error('Failed to fetch logistics data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      {/* 物流配送 */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100 flex items-center gap-2">
          <Truck className="h-6 w-6 text-blue-400" /> 配送管理
        </h2>

        {loading ? (
          <div className="text-blue-200">加载物流数据中...</div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {logistics.map((item) => (
              <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100">
                <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-blue-900/30">
                  <div className="space-y-1">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      {item.company} <span className="font-mono text-slate-400">{item.trackingNo}</span>
                    </CardTitle>
                    <div className="text-xs text-slate-500">订单号: {item.orderNo}</div>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full border ${
                    item.status === 'delivered' ? 'text-green-400 border-green-400/30 bg-green-400/10' :
                    item.status === 'in_transit' ? 'text-blue-400 border-blue-400/30 bg-blue-400/10' :
                    'text-slate-400 border-slate-400/30 bg-slate-400/10'
                  }`}>
                    {item.status === 'delivered' ? '已送达' : item.status === 'in_transit' ? '运输中' : '已揽收'}
                  </div>
                </CardHeader>
                <CardContent className="pt-4 space-y-4">
                  <div className="flex justify-between items-start text-sm">
                    <div>
                      <div className="text-slate-500 text-xs mb-1">当前位置</div>
                      <div className="flex items-center gap-1 text-white">
                        <MapPin className="h-4 w-4 text-blue-500" /> {item.currentLocation}
                      </div>
                    </div>
                    {item.vehiclePlate && (
                      <div className="text-right">
                        <div className="text-slate-500 text-xs mb-1">车辆 GPS</div>
                        <div className="flex items-center gap-1 text-white justify-end">
                           <Truck className="h-4 w-4 text-green-500" /> {item.vehiclePlate}
                        </div>
                        <div className="text-xs text-slate-500">{item.driver} {item.phone}</div>
                      </div>
                    )}
                  </div>

                  <div className="relative pl-4 border-l border-blue-900/50 space-y-4">
                    {item.timeline.map((event, idx) => (
                      <div key={idx} className="relative">
                        <div className={`absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 ${idx === item.timeline.length - 1 ? 'bg-blue-500 border-blue-500' : 'bg-slate-900 border-slate-600'}`}></div>
                        <div className="text-xs flex justify-between">
                          <span className="text-slate-300">{event.status}</span>
                          <span className="text-slate-500">{event.time.split(' ')[1]}</span>
                        </div>
                        <div className="text-[10px] text-slate-500">{event.location}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* 包装管理 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-blue-100 flex items-center gap-2">
            <Package className="h-6 w-6 text-amber-400" /> 包装管理
          </h2>
          <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-md text-sm transition-colors border border-slate-700">
            <Printer className="h-4 w-4" /> 打印追溯码
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {packaging.map((pack) => (
            <Card key={pack.id} className={`bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all ${
              pack.stock < pack.threshold ? 'border-amber-900/50 bg-amber-900/10' : ''
            }`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{pack.name}</CardTitle>
                {pack.stock < pack.threshold && <AlertTriangle className="h-4 w-4 text-amber-500" />}
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between mt-2">
                  <div className="text-2xl font-bold">
                    {pack.stock} <span className="text-sm font-normal text-slate-400">{pack.unit}</span>
                  </div>
                  <div className="text-xs text-slate-500">
                    阈值: {pack.threshold}
                  </div>
                </div>
                <div className="mt-2 text-xs text-slate-500 flex justify-between">
                  <span>上次补货: {pack.lastRestocked}</span>
                  <button className="text-blue-400 hover:text-blue-300">补货</button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Logistics;

import React, { useEffect, useState } from 'react';
import { getDevices, type Device } from '@/api/admin/system';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Signal, Wifi, WifiOff, Battery, Wrench, Video, Plane, ThermometerSun } from "lucide-react";

const Devices = () => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getDevices();
      if (res.code === 200) setDevices(res.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'sensor': return <ThermometerSun className="h-5 w-5" />;
      case 'camera': return <Video className="h-5 w-5" />;
      case 'drone': return <Plane className="h-5 w-5" />;
      default: return <Signal className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">智能设备管理</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {devices.map((device) => (
          <Card key={device.id} className={`bg-slate-900/50 border-blue-900 text-blue-100 ${
            device.status === 'malfunction' ? 'border-red-900/50 bg-red-900/10' : ''
          }`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                {getIcon(device.type)}
                {device.name}
              </CardTitle>
              <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${
                device.status === 'online' ? 'border-green-500/30 text-green-400 bg-green-500/10' :
                device.status === 'offline' ? 'border-slate-500/30 text-slate-400 bg-slate-500/10' :
                'border-red-500/30 text-red-400 bg-red-500/10'
              }`}>
                {device.status === 'online' ? <Wifi className="h-3 w-3" /> : 
                 device.status === 'offline' ? <WifiOff className="h-3 w-3" /> : 
                 <Wrench className="h-3 w-3" />}
                {device.status === 'online' ? '在线' : 
                 device.status === 'offline' ? '离线' : '故障'}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mt-2">
                <div className="flex justify-between text-sm text-slate-400">
                  <span>位置: {device.location}</span>
                  <span>{device.lastActive}</span>
                </div>
                {device.battery !== undefined && (
                  <div className="flex items-center gap-2 text-xs">
                    <Battery className={`h-4 w-4 ${
                      device.battery < 20 ? 'text-red-400' : 'text-green-400'
                    }`} />
                    <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${device.battery < 20 ? 'bg-red-500' : 'bg-green-500'}`}
                        style={{ width: `${device.battery}%` }}
                      ></div>
                    </div>
                    <span className="w-8 text-right">{device.battery}%</span>
                  </div>
                )}
                {device.status === 'malfunction' && (
                  <button className="w-full mt-2 py-1.5 text-xs bg-red-900/30 hover:bg-red-900/50 text-red-300 rounded border border-red-800 transition-colors">
                    申报维修
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Devices;

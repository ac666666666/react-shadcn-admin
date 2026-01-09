import React, { useEffect, useState } from 'react';
import { getCameraList, type CameraData } from '@/api/admin/environment';
import { RefreshCw } from "lucide-react";
import VideoMonitor from '@/components/admin/VideoMonitor';

const Surveillance = () => {
  const [data, setData] = useState<CameraData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCameraList();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch camera list:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">茶园视频监控</h2>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-3 py-1 text-sm bg-blue-900/50 hover:bg-blue-800/50 text-blue-200 rounded-md border border-blue-800 transition-colors">
             <RefreshCw className="h-4 w-4" /> 刷新信号
           </button>
        </div>
      </div>

      {loading ? (
        <div className="text-blue-200">加载摄像头列表中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {data.map((item) => (
            <VideoMonitor 
              key={item.id}
              title={`${item.name} (${item.location})`}
              source={item.cover} // Assuming 'cover' is a placeholder image or video stream URL
              className="h-full"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Surveillance;

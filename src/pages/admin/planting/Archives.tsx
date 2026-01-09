import React, { useEffect, useState } from 'react';
import { getTeaArchives, type TeaArchive } from '@/api/admin/planting';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Trees, User, Ruler, Map as MapIcon, List as ListIcon, ThermometerSun } from "lucide-react";
import CesiumMap from '@/components/admin/CesiumMap';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const Archives = () => {
  const [data, setData] = useState<TeaArchive[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTeaArchives();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch archives:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">茶园档案管理</h2>
        <div className="flex bg-slate-900/50 p-1 rounded-lg border border-slate-800">
          <Button 
            variant="ghost" 
            size="sm"
            className={`${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            onClick={() => setViewMode('list')}
          >
            <ListIcon className="h-4 w-4 mr-2" />
            列表视图
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            className={`${viewMode === 'map' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            onClick={() => setViewMode('map')}
          >
            <MapIcon className="h-4 w-4 mr-2" />
            GIS地图
          </Button>
        </div>
      </div>
      
      <div className="flex-1 min-h-0">
        {loading ? (
          <div className="text-blue-200">加载中...</div>
        ) : viewMode === 'list' ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 overflow-y-auto pb-4">
            {data.map((item) => (
              <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:bg-slate-800/50 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trees className="h-5 w-5 text-green-500" />
                    {item.name}
                  </CardTitle>
                  <CardDescription className="text-blue-400">
                    {item.type}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-400">
                      <Ruler className="h-4 w-4" />
                      种植面积
                    </span>
                    <span>{item.area} 亩</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-400">
                      <User className="h-4 w-4" />
                      负责人
                    </span>
                    <span>{item.manager}</span>
                  </div>
                  
                  <div className="pt-2 mt-2 border-t border-slate-800">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-blue-400"
                      onClick={() => navigate(`/admin/environment/iot?location=${encodeURIComponent(item.name)}`)}
                    >
                      <ThermometerSun className="h-4 w-4 mr-2" />
                      查看环境数据
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="h-full rounded-xl border border-blue-900 overflow-hidden relative">
             <CesiumMap className="h-full w-full" />
             <div className="absolute bottom-4 left-4 z-10 p-4 bg-slate-900/80 backdrop-blur rounded-lg border border-slate-700 max-w-xs">
               <h4 className="font-bold text-white mb-2">GIS 地块信息</h4>
               <div className="space-y-2 text-sm text-slate-300">
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 bg-green-500 rounded-sm opacity-50"></div>
                   <span>一号茶园 (龙井43号)</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 bg-teal-500 rounded-sm opacity-50"></div>
                   <span>二号茶园 (安吉白茶)</span>
                 </div>
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Archives;

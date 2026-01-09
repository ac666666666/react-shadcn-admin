import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboardOverview, getDashboardTasks, type DashboardOverview, type TaskItem } from '@/api/admin/dashboard';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Sprout, ClipboardList, Scale, CheckCircle2, Clock, AlertCircle, Map as MapIcon } from "lucide-react";
import VideoMonitor from '@/components/admin/VideoMonitor';

const Overview = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);

  const handleTaskClick = (task: TaskItem) => {
    switch (task.type) {
      case 'farming':
        navigate('/admin/planting/farming');
        break;
      case 'processing':
        navigate('/admin/processing/production');
        break;
      case 'maintenance':
        navigate('/admin/system/devices');
        break;
      default:
        navigate('/admin/dashboard/tasks');
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [overviewRes, tasksRes] = await Promise.all([
          getDashboardOverview(),
          getDashboardTasks()
        ]);
        
        if (overviewRes.code === 200) setData(overviewRes.data);
        if (tasksRes.code === 200) setTasks(tasksRes.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'processing': return <Clock className="h-4 w-4 text-blue-500" />;
      default: return <AlertCircle className="h-4 w-4 text-amber-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '已完成';
      case 'processing': return '进行中';
      default: return '待处理';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">茶园全景概览</h2>
      </div>
      
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-slate-900/50 border-blue-900 text-blue-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">茶园总面积</CardTitle>
            <Sprout className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : `${data?.totalArea} 亩`}</div>
            <p className="text-xs text-blue-400">+2.1% 较上月</p>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-900/50 border-blue-900 text-blue-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">今日产量</CardTitle>
            <Scale className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : `${data?.dailyYield} kg`}</div>
            <p className="text-xs text-blue-400">+12% 较昨日</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-blue-900 text-blue-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">在线传感器</CardTitle>
            <Activity className="h-4 w-4 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : `${data?.activeSensors} 个`}</div>
            <p className="text-xs text-blue-400">运行正常</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-blue-900 text-blue-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">待办任务</CardTitle>
            <ClipboardList className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : `${data?.pendingTasks} 个`}</div>
            <p className="text-xs text-blue-400">需要处理</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Panorama Map & Video */}
        <div className="col-span-4 space-y-6">
          <Card className="bg-slate-900/50 border-blue-900 text-blue-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapIcon className="h-5 w-5 text-blue-400" />
                茶园地理分布
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative w-full h-[300px] bg-slate-950 rounded-lg overflow-hidden border border-slate-800 flex items-center justify-center group">
                {/* Placeholder for Map/Cesium */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-50 transition-opacity group-hover:opacity-70"></div>
                <div className="relative z-10 text-center">
                  <p className="text-lg font-bold text-white mb-2">3D 数字孪生茶园</p>
                  <p className="text-sm text-slate-300">正在加载 GIS 数据...</p>
                </div>
                
                {/* Weather Warning Badge */}
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur px-3 py-2 rounded-lg border border-slate-700 text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-slate-300">气象状况良好</span>
                  </div>
                  <div className="text-slate-400">温度: 24°C | 湿度: 65%</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
             <VideoMonitor title="一号加工车间监控" />
             <VideoMonitor title="二号发酵室监控" />
          </div>
        </div>

        {/* Task Center */}
        <Card className="col-span-3 bg-slate-900/50 border-blue-900 text-blue-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-purple-400" />
              任务待办中心
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div 
                  key={task.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-950/50 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group"
                  onClick={() => handleTaskClick(task)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full bg-slate-900 border border-slate-800 group-hover:border-blue-900 group-hover:bg-blue-900/20 transition-colors`}>
                      {getStatusIcon(task.status)}
                    </div>
                    <div>
                      <div className="font-medium text-sm text-slate-200 group-hover:text-blue-300 transition-colors">{task.title}</div>
                      <div className="text-xs text-slate-500">{task.date}</div>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    task.status === 'completed' ? 'bg-green-500/10 text-green-400' :
                    task.status === 'processing' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-amber-500/10 text-amber-400'
                  }`}>
                    {getStatusText(task.status)}
                  </span>
                </div>
              ))}
              <button 
                className="w-full py-2 text-sm text-slate-500 hover:text-blue-400 transition-colors border border-dashed border-slate-800 rounded hover:border-blue-900 hover:bg-slate-900/50"
                onClick={() => navigate('/admin/dashboard/tasks')}
              >
                查看更多任务
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Overview;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboardTasks, type TaskItem } from '@/api/admin/dashboard';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckSquare, Clock, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

const TaskCenter = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);

  const handleTaskAction = (task: TaskItem) => {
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
        break;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getDashboardTasks();
        if (res.code === 200) {
          setTasks(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">任务待办中心</h2>
      </div>

      {loading ? (
        <div className="text-blue-200">加载任务中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* 待办任务 */}
          <Card className="bg-slate-900/50 border-blue-900 text-blue-100 md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-blue-400" />
                我的待办
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div key={task.id} 
                    className="flex items-center justify-between p-4 rounded-lg bg-slate-950/50 border border-slate-800 hover:border-blue-800 transition-colors group cursor-pointer"
                    onClick={() => handleTaskAction(task)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-full ${
                        task.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                        task.status === 'processing' ? 'bg-blue-500/10 text-blue-500' :
                        'bg-green-500/10 text-green-500'
                      }`}>
                        {task.status === 'pending' ? <AlertCircle className="h-5 w-5" /> :
                         task.status === 'processing' ? <Clock className="h-5 w-5 animate-spin-slow" /> :
                         <CheckCircle2 className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="font-medium text-slate-200">{task.title}</div>
                        <div className="text-xs text-slate-500 mt-1">截止日期: {task.date}</div>
                      </div>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white">
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TaskCenter;

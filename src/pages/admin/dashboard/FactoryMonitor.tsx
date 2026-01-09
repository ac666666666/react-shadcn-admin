import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Video, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface VideoRecord {
  id: number;
  name: string;
  time: string;
  duration: string;
  status: 'normal' | 'alert' | 'processing';
  size: string;
}

const FactoryMonitor = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [videos, setVideos] = useState<VideoRecord[]>([
    { id: 1, name: '车间01-早班监控.mp4', time: '2024-03-21 08:00:00', duration: '04:00:00', status: 'normal', size: '2.5GB' },
    { id: 2, name: '仓库A区-夜间监控.mp4', time: '2024-03-20 22:00:00', duration: '08:00:00', status: 'normal', size: '4.8GB' },
    { id: 3, name: '发酵室-异常记录.mp4', time: '2024-03-20 14:30:00', duration: '00:15:00', status: 'alert', size: '150MB' },
  ]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const newVideo: VideoRecord = {
            id: Date.now(),
            name: `监控录像-${new Date().toLocaleTimeString()}.mp4`,
            time: new Date().toLocaleString(),
            duration: '01:00:00',
            status: 'processing',
            size: '500MB'
          };
          setVideos([newVideo, ...videos]);
          setIsUploading(false);
          setUploadProgress(0);
          setIsDialogOpen(false);
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">加工厂实时监控</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
              <Upload className="h-4 w-4" /> 上传监控视频
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] bg-slate-950 border-slate-800 text-slate-100">
            <DialogHeader>
              <DialogTitle>上传监控录像</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUpload} className="grid gap-4 py-4">
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="video">视频文件</Label>
                <input 
                  id="video" 
                  type="file" 
                  accept="video/*"
                  className="flex h-10 w-full rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="desc">备注说明</Label>
                <textarea 
                  id="desc" 
                  className="flex min-h-[80px] w-full rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                  placeholder="请输入视频内容说明..."
                />
              </div>
              {isUploading && (
                <div className="space-y-2">
                  <div className="text-xs text-slate-400 flex justify-between">
                    <span>上传中...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="border-slate-800 hover:bg-slate-900 text-slate-300">取消</Button>
                <Button type="submit" disabled={isUploading} className="bg-blue-600 hover:bg-blue-500">
                  {isUploading ? '上传中...' : '开始上传'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* 今日数据概览 */}
        <Card className="bg-slate-900/50 border-blue-900 text-blue-100 md:col-span-2 lg:col-span-3">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex flex-col items-center justify-center p-4 bg-slate-950/50 rounded-lg border border-slate-800">
                <div className="text-sm text-slate-400">今日加工量</div>
                <div className="text-2xl font-bold text-blue-400 mt-2">1,250 kg</div>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-slate-950/50 rounded-lg border border-slate-800">
                <div className="text-sm text-slate-400">设备运行率</div>
                <div className="text-2xl font-bold text-green-400 mt-2">98.5%</div>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-slate-950/50 rounded-lg border border-slate-800">
                <div className="text-sm text-slate-400">异常报警</div>
                <div className="text-2xl font-bold text-red-400 mt-2">1</div>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-slate-950/50 rounded-lg border border-slate-800">
                <div className="text-sm text-slate-400">待处理视频</div>
                <div className="text-2xl font-bold text-amber-400 mt-2">3</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 视频列表 */}
        {videos.map((video) => (
          <Card key={video.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:bg-slate-800/50 transition-colors group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 truncate pr-4">
                <Video className="h-4 w-4 text-slate-400" />
                <span className="truncate">{video.name}</span>
              </CardTitle>
              <div className={`px-2 py-0.5 rounded text-xs border whitespace-nowrap ${
                video.status === 'normal' ? 'border-green-500/50 text-green-400 bg-green-500/10' :
                video.status === 'alert' ? 'border-red-500/50 text-red-400 bg-red-500/10' :
                'border-blue-500/50 text-blue-400 bg-blue-500/10'
              }`}>
                {video.status === 'normal' ? <span className="flex items-center gap-1"><CheckCircle className="h-3 w-3"/> 正常</span> : 
                 video.status === 'alert' ? <span className="flex items-center gap-1"><AlertTriangle className="h-3 w-3"/> 异常</span> : 
                 <span className="flex items-center gap-1"><Clock className="h-3 w-3 animate-spin"/> 处理中</span>}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mt-2 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>录制时间:</span>
                  <span>{video.time}</span>
                </div>
                <div className="flex justify-between">
                  <span>时长:</span>
                  <span>{video.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span>大小:</span>
                  <span>{video.size}</span>
                </div>
              </div>
              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="outline" className="w-full h-8 border-blue-900 hover:bg-blue-900/50 text-blue-200">
                  播放
                </Button>
                <Button size="sm" variant="outline" className="w-full h-8 border-blue-900 hover:bg-blue-900/50 text-blue-200">
                  详情
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FactoryMonitor;

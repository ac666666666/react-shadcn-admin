import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Upload, Play, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoMonitorProps {
  title: string;
  source?: string; // URL of the video stream or file
  onUpload?: (file: File) => void;
  className?: string;
}

const VideoMonitor: React.FC<VideoMonitorProps> = ({ title, source, onUpload, className }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(source || null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      if (onUpload) onUpload(file);
    }
  };

  return (
    <Card className={`bg-slate-900/50 border-blue-900 text-blue-100 overflow-hidden ${className}`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 bg-slate-950/30">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Video className="h-4 w-4 text-blue-400" />
          {title}
        </CardTitle>
        <div className="flex items-center gap-2">
          <label htmlFor={`upload-${title}`} className="cursor-pointer">
            <div className="p-1 hover:bg-slate-800 rounded transition-colors" title="上传监控视频">
              <Upload className="h-4 w-4 text-slate-400 hover:text-blue-400" />
            </div>
            <input 
              id={`upload-${title}`} 
              type="file" 
              accept="video/*" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </label>
          <button className="p-1 hover:bg-slate-800 rounded transition-colors" title="全屏">
            <Maximize2 className="h-4 w-4 text-slate-400 hover:text-blue-400" />
          </button>
        </div>
      </CardHeader>
      <CardContent className="p-0 relative aspect-video bg-black flex items-center justify-center group">
        {videoUrl ? (
          <video 
            src={videoUrl} 
            className="w-full h-full object-contain" 
            controls 
            autoPlay={isPlaying}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-slate-600">
            <div className="w-16 h-16 rounded-full border-2 border-slate-700 flex items-center justify-center">
              <Video className="h-8 w-8" />
            </div>
            <p className="text-sm">暂无信号 / 等待上传</p>
            <label htmlFor={`upload-center-${title}`} className="mt-2">
              <Button variant="outline" size="sm" className="border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-blue-400 pointer-events-none">
                点击右上角上传
              </Button>
            </label>
          </div>
        )}
        
        {/* Overlay for "LIVE" indicator if playing */}
        {videoUrl && (
          <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-0.5 bg-red-900/80 rounded text-[10px] text-white font-bold tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            LIVE
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default VideoMonitor;

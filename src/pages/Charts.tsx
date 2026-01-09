import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';

const DigitalTwin = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-blue-100 p-12 flex flex-col items-center justify-center relative overflow-hidden">
       {/* 背景装饰 */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="z-10 text-center space-y-8 max-w-2xl bg-slate-900/50 p-12 rounded-2xl border border-blue-500/30 backdrop-blur-md shadow-[0_0_50px_rgba(37,99,235,0.2)]">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-blue-500">
          数字孪生茶园
        </h1>
        
        <p className="text-slate-300 text-lg leading-relaxed">
          这里将展示高精度的数字孪生茶园模型，集成实时传感器数据、生长模拟算法以及环境仿真系统。
          通过数字孪生技术，实现对茶园全生命周期的精准管控与预测。
        </p>
        
        <div className="pt-8">
            <Button variant="outline" className="border-blue-500/50 text-blue-300 hover:bg-blue-900/50 hover:text-blue-100" onClick={() => navigate('/')}>
            返回首页
            </Button>
        </div>
      </div>
    </div>
  );
};

export default DigitalTwin;

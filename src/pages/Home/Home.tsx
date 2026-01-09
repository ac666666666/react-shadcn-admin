import { useNavigate } from 'react-router-dom';
import TeaGardenMap from "@/components/home/TeaGardenMap";
import NavBar from "@/components/NavBar";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen text-blue-100 overflow-hidden relative selection:bg-blue-500/30 font-sans bg-black">
      {/* 顶部导航栏 (Left & Right) */}
      <NavBar />

      {/* 中间标题 (Centered Header) */}
      <header className="absolute top-0 w-full h-[100px] z-10 bg-gradient-to-b from-[#000f1e]/95 to-transparent flex flex-col items-center justify-start pt-[20px] pointer-events-none">
         <h1 className="text-[#00f2ff] m-0 mb-[10px] drop-shadow-[0_0_10px_rgba(0,242,255,0.8)] font-['Orbitron'] tracking-[4px] uppercase text-3xl md:text-2xl font-bold">
           采芝村智慧茶园数字化管理平台
         </h1>
         <div className="w-[40%] h-[2px] bg-gradient-to-r from-transparent via-[#00f2ff]/50 to-transparent" />
      </header>

      {/* 背景地图 - 绝对定位以撑满全屏 */}
      <div className="absolute inset-0 z-0">
        <TeaGardenMap />
      </div>

      {/* 背景装饰：网格 - 调整透明度以显示地图 */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-10 pointer-events-none" />
      
      {/* 背景装饰：光晕 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
    </div>
  )
}

export default Home;

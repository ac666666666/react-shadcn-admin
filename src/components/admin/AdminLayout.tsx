import { Outlet, useLocation } from "react-router-dom";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import { NavTabs } from "./NavTabs";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// 注册 GSAP 插件
gsap.registerPlugin(useGSAP);

const AnimatedOutlet = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useGSAP(() => {
    // 简单的进场动画：透明度从 0 到 1，Y 轴从 10 到 0
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "all" }
    );
  }, { scope: containerRef, dependencies: [location.pathname] });

  return (
    <div ref={containerRef} className="h-full">
      <Outlet />
    </div>
  );
};

export function AdminLayout() {
  return (
    <div className="flex min-h-screen w-full bg-slate-950 text-blue-100">
      <AdminSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminHeader />
        <NavTabs />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-blue-900/50 scrollbar-track-transparent">
          <AnimatedOutlet />
        </main>
      </div>
    </div>
  );
}

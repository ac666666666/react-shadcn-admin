import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { X, RotateCcw } from "lucide-react";
import { getBreadcrumbNameMap } from "@/config/menu";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useTabStore } from "@/store/useTabStore";

interface Tab {
  title: string;
  path: string;
}

export function NavTabs() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { tabs, addTab, removeTab: removeTabFromStore } = useTabStore();
  const breadcrumbMap = useMemo(() => getBreadcrumbNameMap(), []);

  // Watch location change to add new tab
  useEffect(() => {
    // 排除一些不需要的路径，比如登录页（如果有）
    if (location.pathname === "/login") return;

    // 获取标题 Key
    let titleKey = breadcrumbMap[location.pathname];
    
    // 如果没有精确匹配，尝试匹配上一级（针对详情页等）或者直接显示最后的路径段
    if (!titleKey) {
        const parts = location.pathname.split('/').filter(Boolean);
        if (parts.length > 0) {
            titleKey = parts[parts.length - 1];
        } else {
            titleKey = "common.home"; // Fallback to home key
        }
    }

    addTab({ title: titleKey || "unknown", path: location.pathname });
  }, [location.pathname, breadcrumbMap, addTab]);

  const removeTab = (e: React.MouseEvent, path: string) => {
    e.stopPropagation();
    
    if (path === location.pathname) {
       // Find current index to determine where to go
       const index = tabs.findIndex(t => t.path === path);
       const newTabs = tabs.filter(t => t.path !== path);
       
       if (newTabs.length > 0) {
         // Try to go to the previous tab (left), otherwise the one that took its place (which was right)
         // Actually, usually users expect to go to the left tab when closing current.
         const targetIndex = index > 0 ? index - 1 : 0;
         navigate(newTabs[targetIndex].path);
       } else {
         navigate("/admin");
       }
    }
    
    removeTabFromStore(path);
  };
  
  const refreshCurrent = () => {
      navigate(0); 
  };

  return (
    <div className="border-b border-blue-900/30 bg-slate-950/30 px-4 py-1.5 flex items-center gap-2">
       <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex w-max space-x-2 py-1">
             {tabs.map(tab => (
               <div
                 key={tab.path}
                 onClick={() => navigate(tab.path)}
                 className={cn(
                   "group flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-all border select-none",
                   location.pathname === tab.path 
                     ? "bg-blue-600/20 text-blue-300 border-blue-500/50 shadow-sm shadow-blue-900/20" 
                     : "bg-slate-900/50 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200"
                 )}
               >
                 {/* 优先从 breadcrumbMap 获取翻译键值，解决旧数据缓存问题 */}
                 <span>{t(breadcrumbMap[tab.path] || tab.title)}</span>
                 <span 
                    className={cn(
                        "rounded-full p-0.5 hover:bg-white/10 transition-colors",
                        location.pathname === tab.path ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    )}
                    onClick={(e) => removeTab(e, tab.path)}
                 >
                     <X className="h-3 w-3" />
                 </span>
               </div>
             ))}
          </div>
          <ScrollBar orientation="horizontal" className="h-2" />
       </ScrollArea>
       
       <div className="pl-2 border-l border-blue-900/30">
           <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-400 hover:text-blue-300" onClick={refreshCurrent} title={t('common.refresh')}>
               <RotateCcw className="h-3.5 w-3.5" />
           </Button>
       </div>
    </div>
  )
}

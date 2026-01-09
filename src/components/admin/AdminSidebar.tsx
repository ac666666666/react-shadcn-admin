import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronRight } from "lucide-react";
import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { sidebarItems } from "@/config/menu";
import { useTranslation } from "react-i18next";

const SidebarItem = ({ item, isOpen, onToggle }: { item: any, isOpen: boolean, onToggle: () => void }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const contentRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  
  const isActive = item.href === location.pathname || item.items?.some((sub: any) => sub.href === location.pathname);

  useGSAP(() => {
    // 高度动画优化
    if (isOpen) {
      gsap.to(contentRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.4,
        ease: "power3.out", // 更丝滑的缓动
      });
      gsap.to(arrowRef.current, {
        rotation: 90,
        duration: 0.4,
        ease: "back.out(1.7)" // 箭头加一点回弹
      });
    } else {
      gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power3.in",
      });
      gsap.to(arrowRef.current, {
        rotation: 0,
        duration: 0.3,
        ease: "power3.inOut"
      });
    }
  }, { dependencies: [isOpen] });

  return (
    <div className="w-full">
      <div className="flex items-center w-full">
        {!item.items ? (
          <Link to={item.href || "#"} className="w-full">
            <Button
              variant={isActive ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-2",
                isActive
                  ? "bg-blue-600 hover:bg-blue-500 text-white"
                  : "text-blue-200 hover:text-blue-100 hover:bg-blue-900/50"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-base">{t(item.title)}</span>
            </Button>
          </Link>
        ) : (
          <Button
            onClick={onToggle}
            variant="ghost"
            className={cn(
              "w-full justify-between gap-2",
              isActive
                ? "text-blue-100 bg-blue-900/30"
                : "text-blue-200 hover:text-blue-100 hover:bg-blue-900/50"
            )}
          >
            <div className="flex items-center gap-2">
              <item.icon className="h-5 w-5" />
              <span className="text-base">{t(item.title)}</span>
            </div>
            <ChevronRight ref={arrowRef} className="h-5 w-5 transition-transform" />
          </Button>
        )}
      </div>

      {item.items && (
        <div 
          ref={contentRef} 
          className="overflow-hidden h-0 opacity-0"
        >
          <div className="pl-6 space-y-1 mt-1">
            {item.items.map((subItem: any, subIndex: number) => (
              <Link key={subIndex} to={subItem.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "w-full justify-start gap-2 h-9",
                    location.pathname === subItem.href
                      ? "bg-blue-600/20 text-blue-300"
                      : "text-slate-400 hover:text-blue-200 hover:bg-blue-900/20"
                  )}
                >
                  {subItem.icon && <subItem.icon className="h-4 w-4 mr-1" />}
                  <span className="text-sm">{t(subItem.title)}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export function AdminSidebar() {
  const [openItems, setOpenItems] = useState<string[]>(["首页看板"]);

  const toggleItem = (title: string) => {
    setOpenItems(prev =>
      prev.includes(title)
        ? prev.filter(i => i !== title)
        : [...prev, title]
    );
  };

  return (
    <div className="hidden border-r bg-slate-950 text-blue-100 lg:block dark w-64 flex-shrink-0 z-20">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b border-blue-900/30 px-6">
          <Link className="flex items-center gap-2 font-semibold" to="/">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              智慧茶园系统
            </span>
          </Link>
        </div>
        <ScrollArea className="flex-1 px-3">
          <div className="flex flex-col gap-2 py-4">
            <nav className="grid gap-1 px-2">
              {sidebarItems.map((item, index) => (
                <SidebarItem 
                  key={index} 
                  item={item} 
                  isOpen={openItems.includes(item.title)}
                  onToggle={() => toggleItem(item.title)}
                />
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

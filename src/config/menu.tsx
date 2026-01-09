import {
  LayoutDashboard,
  Sprout,
  CloudSun,
  Factory,
  ShieldCheck,
  Truck,
  BarChart3,
  Settings,
  Map,
  MonitorPlay,
  ClipboardList,
  Activity,
  FileText,
  CalendarDays,
  Package,
  Hand,
  Wifi,
  Siren,
  Video,
  Coins,
  Cog,
  Warehouse,
  QrCode,
  ClipboardCheck,
  ShoppingCart,
  MapPin,
  LineChart,
  PieChart,
  TrendingUp,
  Users,
  Cpu,
  Settings2
} from "lucide-react";

export interface MenuItem {
  title: string;
  icon?: any;
  href?: string;
  items?: MenuItem[];
}

export const sidebarItems: MenuItem[] = [
  {
    title: "menu.dashboard",
    icon: LayoutDashboard,
    href: "/admin",
    items: [
      { title: "menu.overview", href: "/admin/overview", icon: Map },
      { title: "menu.factory", href: "/admin/factory", icon: MonitorPlay },
      { title: "menu.tasks", href: "/admin/tasks", icon: ClipboardList },
      { title: "menu.metrics", href: "/admin/metrics", icon: Activity },
    ]
  },
  {
    title: "menu.planting",
    icon: Sprout,
    items: [
      { title: "menu.archives", href: "/admin/planting/archives", icon: FileText },
      { title: "menu.plan", href: "/admin/planting/plan", icon: CalendarDays },
      { title: "menu.inputs", href: "/admin/planting/inputs", icon: Package },
      { title: "menu.picking", href: "/admin/planting/picking", icon: Hand },
    ]
  },
  {
    title: "menu.environment",
    icon: CloudSun,
    items: [
      { title: "menu.iot", href: "/admin/environment/iot", icon: Wifi },
      { title: "menu.warning", href: "/admin/environment/warning", icon: Siren },
      { title: "menu.surveillance", href: "/admin/environment/surveillance", icon: Video },
    ]
  },
  {
    title: "menu.processing",
    icon: Factory,
    items: [
      { title: "menu.purchase", href: "/admin/processing/purchase", icon: Coins },
      { title: "menu.production", href: "/admin/processing/production", icon: Cog },
      { title: "menu.storage", href: "/admin/processing/storage", icon: Warehouse },
    ]
  },
  {
    title: "menu.quality",
    icon: ShieldCheck,
    items: [
      { title: "menu.traceability", href: "/admin/quality/traceability", icon: QrCode },
      { title: "menu.inspection", href: "/admin/quality/inspection", icon: ClipboardCheck },
    ]
  },
  {
    title: "menu.supply",
    icon: Truck,
    items: [
      { title: "menu.orders", href: "/admin/supply/orders", icon: ShoppingCart },
      { title: "menu.logistics", href: "/admin/supply/logistics", icon: MapPin },
    ]
  },
  {
    title: "menu.analysis",
    icon: BarChart3,
    items: [
      { title: "menu.prodAnalysis", href: "/admin/analysis/production", icon: LineChart },
      { title: "menu.qualAnalysis", href: "/admin/analysis/quality", icon: PieChart },
      { title: "menu.marketAnalysis", href: "/admin/analysis/market", icon: TrendingUp },
    ]
  },
  {
    title: "menu.system",
    icon: Settings,
    items: [
      { title: "menu.org", href: "/admin/system/org", icon: Users },
      { title: "menu.devices", href: "/admin/system/devices", icon: Cpu },
      { title: "menu.sysSettings", href: "/admin/system/settings", icon: Settings2 },
    ]
  },
];

// 扁平化菜单用于面包屑查找
export const getBreadcrumbNameMap = () => {
  const map: Record<string, string> = {
    '/admin': '首页看板',
  };
  
  const traverse = (items: MenuItem[]) => {
    items.forEach(item => {
      if (item.href) {
        map[item.href] = item.title;
      }
      
      // 尝试推断父级菜单的路径 (针对没有 href 的父菜单)
      if (item.items && item.items.length > 0) {
        const firstChild = item.items[0];
        if (firstChild.href) {
           const lastSlashIndex = firstChild.href.lastIndexOf('/');
           if (lastSlashIndex > 0) {
              const parentPath = firstChild.href.substring(0, lastSlashIndex);
               // 只有当父菜单没有明确的 href 时，才使用推断的路径
               if (!item.href) {
                  map[parentPath] = item.title;
               }
           }
        }
        traverse(item.items);
      }
    });
  };
  
  traverse(sidebarItems);
  return map;
};

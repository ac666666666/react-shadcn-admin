import React, { Suspense, lazy } from 'react';
import { useRoutes } from 'react-router-dom';
import { AdminLayout } from '@/components/admin/AdminLayout';
import loadingGif from '@/assets/img/lazy.gif';

// Loading 组件
const Loading = () => (
  <div className="flex h-full w-full flex-col items-center justify-center min-h-[400px] gap-6">
    <img src={loadingGif} alt="Loading..." className="h-64 w-auto" />
    <div className="relative">
      <div className="text-2xl font-bold tracking-[0.3em] bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent animate-pulse">
        正在构建数字孪生茶园...
      </div>
      <div className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 blur-[1px]"></div>
    </div>
  </div>
);

// 懒加载辅助函数
const lazyLoad = (Component: React.ComponentType) => {
  return (
    <Suspense fallback={<Loading />}>
      <Component />
    </Suspense>
  );
};

// 基础页面
const Home = lazy(() => import('@/pages/Home/Home.tsx'));
const Charts = lazy(() => import('@/pages/Charts'));
const DigitalTwin = lazy(() => import('@/pages/DigitalTwin.tsx'));
const Dashboard = lazy(() => import('@/pages/admin/Dashboard'));

// Dashboard Submenu
const Overview = lazy(() => import('@/pages/admin/dashboard/Overview'));
const FactoryMonitor = lazy(() => import('@/pages/admin/dashboard/FactoryMonitor'));
const TaskCenter = lazy(() => import('@/pages/admin/dashboard/TaskCenter'));
const KeyMetrics = lazy(() => import('@/pages/admin/dashboard/KeyMetrics'));

// Planting
const Archives = lazy(() => import('@/pages/admin/planting/Archives'));
const FarmingPlan = lazy(() => import('@/pages/admin/planting/FarmingPlan'));
const Inputs = lazy(() => import('@/pages/admin/planting/Inputs'));
const Picking = lazy(() => import('@/pages/admin/planting/Picking'));

// Environment
const IoT = lazy(() => import('@/pages/admin/environment/IoT'));
const Warning = lazy(() => import('@/pages/admin/environment/Warning'));
const Surveillance = lazy(() => import('@/pages/admin/environment/Surveillance'));

// Processing
const Purchase = lazy(() => import('@/pages/admin/processing/Purchase'));
const Production = lazy(() => import('@/pages/admin/processing/Production'));
const Storage = lazy(() => import('@/pages/admin/processing/Storage'));

// Quality
const Traceability = lazy(() => import('@/pages/admin/quality/Traceability'));
const Inspection = lazy(() => import('@/pages/admin/quality/Inspection'));

// Supply
const Orders = lazy(() => import('@/pages/admin/supply/Orders'));
const Logistics = lazy(() => import('@/pages/admin/supply/Logistics'));

// Analysis
const ProductionAnalysis = lazy(() => import('@/pages/admin/analysis/ProductionAnalysis'));
const QualityAnalysis = lazy(() => import('@/pages/admin/analysis/QualityAnalysis'));
const MarketAnalysis = lazy(() => import('@/pages/admin/analysis/MarketAnalysis'));

// System
const Organization = lazy(() => import('@/pages/admin/system/Organization'));
const Devices = lazy(() => import('@/pages/admin/system/Devices'));
const Settings = lazy(() => import('@/pages/admin/system/Settings'));

const routes = [
  {
    path: '/',
    element: lazyLoad(Home),
  },
  {
    path: '/charts',
    element: lazyLoad(Charts),
  },
  {
    path: '/digital-twin',
    element: lazyLoad(DigitalTwin),
  },
  {
    path: '/admin',
    element: <AdminLayout />, // Layout 通常不懒加载，或者在内部处理
    children: [
      { index: true, element: lazyLoad(Dashboard) },
      
      // Dashboard Submenu
      { path: 'overview', element: lazyLoad(Overview) },
      { path: 'factory', element: lazyLoad(FactoryMonitor) },
      { path: 'tasks', element: lazyLoad(TaskCenter) },
      { path: 'metrics', element: lazyLoad(KeyMetrics) },

      // Planting
      { path: 'planting/archives', element: lazyLoad(Archives) },
      { path: 'planting/plan', element: lazyLoad(FarmingPlan) },
      { path: 'planting/inputs', element: lazyLoad(Inputs) },
      { path: 'planting/picking', element: lazyLoad(Picking) },

      // Environment
      { path: 'environment/iot', element: lazyLoad(IoT) },
      { path: 'environment/warning', element: lazyLoad(Warning) },
      { path: 'environment/surveillance', element: lazyLoad(Surveillance) },

      // Processing
      { path: 'processing/purchase', element: lazyLoad(Purchase) },
      { path: 'processing/production', element: lazyLoad(Production) },
      { path: 'processing/storage', element: lazyLoad(Storage) },

      // Quality
      { path: 'quality/traceability', element: lazyLoad(Traceability) },
      { path: 'quality/inspection', element: lazyLoad(Inspection) },

      // Supply
      { path: 'supply/orders', element: lazyLoad(Orders) },
      { path: 'supply/logistics', element: lazyLoad(Logistics) },

      // Analysis
      { path: 'analysis/production', element: lazyLoad(ProductionAnalysis) },
      { path: 'analysis/quality', element: lazyLoad(QualityAnalysis) },
      { path: 'analysis/market', element: lazyLoad(MarketAnalysis) },

      // System
      { path: 'system/org', element: lazyLoad(Organization) },
      { path: 'system/devices', element: lazyLoad(Devices) },
      { path: 'system/settings', element: lazyLoad(Settings) },
    ],
  },
];

const RouterConfig = () => {
  return useRoutes(routes);
};

export default RouterConfig;

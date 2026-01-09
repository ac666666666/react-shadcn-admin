const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-blue-100">仪表盘</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-blue-900 bg-slate-900/50 p-6 text-blue-100 shadow">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">总用户数</h3>
          </div>
          <div className="text-2xl font-bold">1,234</div>
          <p className="text-xs text-blue-400">+20.1% 较上月</p>
        </div>
        <div className="rounded-xl border border-blue-900 bg-slate-900/50 p-6 text-blue-100 shadow">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">活跃会话</h3>
          </div>
          <div className="text-2xl font-bold">+573</div>
          <p className="text-xs text-blue-400">+201 较上小时</p>
        </div>
        <div className="rounded-xl border border-blue-900 bg-slate-900/50 p-6 text-blue-100 shadow">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">系统负载</h3>
          </div>
          <div className="text-2xl font-bold">12%</div>
          <p className="text-xs text-blue-400">-4% 较昨日</p>
        </div>
        <div className="rounded-xl border border-blue-900 bg-slate-900/50 p-6 text-blue-100 shadow">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">响应时间</h3>
          </div>
          <div className="text-2xl font-bold">45ms</div>
          <p className="text-xs text-blue-400">+2ms 较昨日</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border border-blue-900 bg-slate-900/50 p-6 text-blue-100">
          <div className="mb-4">
            <h3 className="text-lg font-medium">访问概览</h3>
          </div>
          <div className="h-[200px] flex items-center justify-center text-slate-500 border border-dashed border-blue-900/50 rounded">
            图表区域
          </div>
        </div>
        <div className="col-span-3 rounded-xl border border-blue-900 bg-slate-900/50 p-6 text-blue-100">
          <div className="mb-4">
            <h3 className="text-lg font-medium">最近活动</h3>
          </div>
          <div className="space-y-4">
             <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">用户注册</p>
                  <p className="text-sm text-slate-400">user@example.com</p>
                </div>
                <div className="ml-auto font-medium text-sm text-blue-400">Just now</div>
             </div>
             {/* 更多列表项 */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

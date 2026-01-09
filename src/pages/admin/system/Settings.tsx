import React, { useEffect, useState } from 'react';
import { getSettings, type TeaCategory, type WarningRule } from '@/api/admin/system';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings as SettingsIcon, Bell, ListTree } from "lucide-react";

const Settings = () => {
  const [categories, setCategories] = useState<TeaCategory[]>([]);
  const [rules, setRules] = useState<WarningRule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getSettings();
      if (res.code === 200) {
        setCategories(res.data.categories);
        setRules(res.data.rules);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">系统设置</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-slate-900/50 border-blue-900 text-blue-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListTree className="h-5 w-5 text-blue-400" />
              茶品类目自定义
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {categories.map((cat) => (
              <div key={cat.id} className="p-3 bg-slate-950/50 rounded-lg border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-blue-200">{cat.name}</span>
                  <button className="text-xs text-blue-400 hover:text-blue-300">编辑</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.processTemplate.map((proc, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-slate-900 rounded border border-slate-700 text-slate-400">
                      {idx + 1}. {proc}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <button className="w-full py-2 border border-dashed border-slate-700 text-slate-500 rounded hover:bg-slate-900/50 hover:text-slate-300 transition-colors">
              + 添加新品类
            </button>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-blue-900 text-blue-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber-400" />
              预警规则配置
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {rules.map((rule) => (
              <div key={rule.id} className="flex items-center justify-between p-3 bg-slate-950/50 rounded-lg border border-slate-800">
                <div>
                  <div className="font-medium text-slate-200">{rule.name}</div>
                  <div className="text-xs text-slate-500 mt-1">
                    当 {rule.metric} {rule.condition} {rule.threshold}{rule.unit} 时触发
                  </div>
                </div>
                <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                  rule.enabled ? 'bg-blue-600' : 'bg-slate-700'
                }`}>
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${
                    rule.enabled ? 'left-6' : 'left-1'
                  }`}></div>
                </div>
              </div>
            ))}
            <button className="w-full py-2 border border-dashed border-slate-700 text-slate-500 rounded hover:bg-slate-900/50 hover:text-slate-300 transition-colors">
              + 添加新规则
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;

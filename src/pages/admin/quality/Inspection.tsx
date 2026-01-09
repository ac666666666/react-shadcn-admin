import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getInspectionRecords, type InspectionRecord } from '@/api/admin/quality';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, FileText, CheckCircle2, XCircle, Award, Microscope, Plus, Upload, FileUp, X } from "lucide-react";

const Inspection = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const batchNoFilter = searchParams.get('batchNo');
  const [data, setData] = useState<InspectionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<'all' | 'pesticide' | 'sensory'>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<InspectionRecord>>({
    type: 'pesticide',
    result: 'pass',
    items: []
  });
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getInspectionRecords();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch inspection records:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddRecord = () => {
    const id = Math.max(...data.map(d => d.id)) + 1;
    const record: InspectionRecord = {
      id,
      batchNo: newRecord.batchNo || `PROD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-NEW`,
      productName: newRecord.productName || '新进茶叶',
      type: newRecord.type as 'pesticide' | 'sensory',
      date: new Date().toISOString().split('T')[0],
      inspector: newRecord.inspector || '当前用户',
      result: newRecord.result as any,
      score: newRecord.type === 'sensory' ? (newRecord.score || 90) : undefined,
      reportFile: file ? file.name : undefined,
      items: [
        { name: '示例检测项', value: '合格', standard: '符合标准', status: 'pass' }
      ]
    };
    setData([record, ...data]);
    setIsDialogOpen(false);
    setNewRecord({ type: 'pesticide', result: 'pass', items: [] });
    setFile(null);
  };

  const filteredData = (filterType === 'all' ? data : data.filter(item => item.type === filterType))
    .filter(item => !batchNoFilter || item.batchNo === batchNoFilter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-blue-100">品控检验管理</h2>
          {batchNoFilter && (
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-900/30 border border-blue-800 rounded-full text-sm text-blue-200">
              <span>批次: {batchNoFilter}</span>
              <button 
                onClick={() => setSearchParams({})}
                className="hover:text-white transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
        <div className="flex gap-4">
           <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
                <Plus className="h-4 w-4" /> 新增质检
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-slate-950 border-slate-800 text-slate-100">
              <DialogHeader>
                <DialogTitle>新增质检记录</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="type" className="text-right">类型</Label>
                  <select 
                    id="type" 
                    className="col-span-3 flex h-10 w-full rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                    value={newRecord.type}
                    onChange={(e) => setNewRecord({...newRecord, type: e.target.value as any})}
                  >
                    <option value="pesticide">农残快检</option>
                    <option value="sensory">感官审评</option>
                  </select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="product" className="text-right">产品名称</Label>
                  <Input 
                    id="product" 
                    className="col-span-3" 
                    value={newRecord.productName || ''}
                    onChange={(e) => setNewRecord({...newRecord, productName: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="batch" className="text-right">批次号</Label>
                  <Input 
                    id="batch" 
                    className="col-span-3" 
                    value={newRecord.batchNo || ''}
                    onChange={(e) => setNewRecord({...newRecord, batchNo: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="inspector" className="text-right">检测员</Label>
                  <Input 
                    id="inspector" 
                    className="col-span-3" 
                    value={newRecord.inspector || ''}
                    onChange={(e) => setNewRecord({...newRecord, inspector: e.target.value})}
                  />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="result" className="text-right">结果</Label>
                  <select 
                    id="result" 
                    className="col-span-3 flex h-10 w-full rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                    value={newRecord.result}
                    onChange={(e) => setNewRecord({...newRecord, result: e.target.value as any})}
                  >
                    <option value="pass">合格</option>
                    <option value="fail">不合格</option>
                    <option value="excellent">特级</option>
                    <option value="good">一级</option>
                  </select>
                </div>
                {newRecord.type === 'sensory' && (
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="score" className="text-right">评分</Label>
                    <Input 
                      id="score" 
                      type="number"
                      className="col-span-3" 
                      value={newRecord.score || ''}
                      onChange={(e) => setNewRecord({...newRecord, score: Number(e.target.value)})}
                    />
                  </div>
                )}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">报告上传</Label>
                  <div className="col-span-3 border-2 border-dashed border-slate-800 rounded-lg p-4 hover:bg-slate-900/50 transition-colors cursor-pointer text-center relative">
                    <input 
                      type="file" 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      {file ? (
                        <>
                          <FileText className="h-6 w-6 text-blue-400" />
                          <span className="text-sm text-blue-200">{file.name}</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-6 w-6" />
                          <span className="text-xs">点击或拖拽上传检测报告</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="border-slate-800 hover:bg-slate-900 text-slate-300">取消</Button>
                <Button onClick={handleAddRecord} className="bg-blue-600 hover:bg-blue-500">确认添加</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <div className="flex gap-2 bg-slate-900/50 p-1 rounded-lg border border-blue-900/50">
            <button 
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${filterType === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-blue-200'}`}
            >
              全部
            </button>
          <button 
            onClick={() => setFilterType('pesticide')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${filterType === 'pesticide' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-blue-200'}`}
          >
            农残检测
          </button>
          <button 
            onClick={() => setFilterType('sensory')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${filterType === 'sensory' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-blue-200'}`}
          >
            感官审评
          </button>
        </div>
      </div>
    </div>

      {loading ? (
        <div className="text-blue-200">加载质检记录中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredData.map((item) => (
            <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100 hover:border-blue-700 transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  {item.type === 'pesticide' ? (
                    <Microscope className="h-4 w-4 text-purple-400" />
                  ) : (
                    <Award className="h-4 w-4 text-amber-400" />
                  )}
                  {item.type === 'pesticide' ? '农残快检' : '感官审评'}
                </CardTitle>
                <div className={`text-xs px-2 py-1 rounded-full border flex items-center gap-1 ${
                  item.result === 'pass' || item.result === 'excellent' || item.result === 'good' ? 
                  'text-green-400 border-green-400/30 bg-green-400/10' : 
                  'text-red-500 border-red-500/30 bg-red-500/10'
                }`}>
                  {item.result === 'pass' || item.result === 'excellent' || item.result === 'good' ? 
                    <CheckCircle2 className="h-3 w-3" /> : 
                    <XCircle className="h-3 w-3" />
                  }
                  {item.result === 'pass' ? '合格' : 
                   item.result === 'excellent' ? '特级' : 
                   item.result === 'good' ? '一级' : '不合格'}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-white text-lg">{item.productName}</div>
                    <div className="text-xs text-slate-500 mt-1">批次: {item.batchNo}</div>
                  </div>
                  {item.score && (
                    <div className="text-2xl font-bold text-amber-400 italic">
                      {item.score}<span className="text-xs text-slate-500 not-italic ml-1">分</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 bg-slate-950/30 p-3 rounded-lg border border-blue-900/20">
                  {item.items.map((subItem, idx) => (
                    <div key={idx} className="flex justify-between text-xs items-center">
                      <span className="text-slate-400">{subItem.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-blue-100">{subItem.value}</span>
                        {item.type === 'pesticide' && (
                          <span className={`text-[10px] px-1 rounded ${subItem.status === 'pass' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {subItem.status === 'pass' ? '合格' : '超标'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-blue-900/30 flex justify-between items-center text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span>{item.inspector}</span>
                    <span>{item.date}</span>
                  </div>
                  {item.reportFile && (
                    <button className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors">
                      <FileText className="h-3 w-3" /> 报告
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inspection;

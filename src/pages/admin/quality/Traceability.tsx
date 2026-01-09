import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getTraceRecords, type TraceRecord } from '@/api/admin/quality';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Link as LinkIcon, Sprout, Tractor, Hand, Factory, TestTube, Warehouse, ShieldCheck } from "lucide-react";

const Trace = () => {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<TraceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTraceRecords();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch trace records:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const code = searchParams.get('code');
    if (code) {
      setSearchTerm(code);
    }
  }, [searchParams]);

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case 'planting': return <Sprout className="h-5 w-5" />;
      case 'farming': return <Tractor className="h-5 w-5" />;
      case 'picking': return <Hand className="h-5 w-5" />;
      case 'processing': return <Factory className="h-5 w-5" />;
      case 'testing': return <TestTube className="h-5 w-5" />;
      case 'storage': return <Warehouse className="h-5 w-5" />;
      default: return <LinkIcon className="h-5 w-5" />;
    }
  };

  const filteredData = data.filter(item => 
    item.productName.includes(searchTerm) || item.traceCode.includes(searchTerm) || item.batchNo.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">全流程追溯</h2>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="输入溯源码 / 批次号 / 产品名称查询"
            className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-blue-900 rounded-md text-sm text-blue-100 focus:outline-none focus:border-blue-500 placeholder-slate-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-blue-200">加载追溯数据中...</div>
      ) : (
        <div className="grid gap-6">
          {filteredData.map((item) => (
            <Card key={item.id} className="bg-slate-900/50 border-blue-900 text-blue-100 overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                {/* Product Info & Blockchain Status */}
                <div className="lg:w-1/3 p-6 border-b lg:border-b-0 lg:border-r border-blue-900/50 bg-slate-900/80">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-800 shrink-0">
                      <img src={item.coverImage} alt={item.productName} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.productName}</h3>
                      <div className="text-sm text-slate-400 mt-1">溯源码: <span className="text-blue-400 font-mono">{item.traceCode}</span></div>
                      <div className="text-sm text-slate-400">批次号: <span className="text-slate-300">{item.batchNo}</span></div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 rounded-lg bg-blue-950/30 border border-blue-900/30">
                    <div className="flex items-center gap-2 text-green-400 font-semibold mb-2">
                      <ShieldCheck className="h-5 w-5" /> 区块链已存证
                    </div>
                    <div className="space-y-2 text-xs text-slate-400 font-mono">
                      <div className="flex justify-between">
                        <span>TX Hash:</span>
                        <span className="text-slate-500 truncate max-w-[150px]" title={item.blockchainInfo.txHash}>{item.blockchainInfo.txHash}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Block Height:</span>
                        <span className="text-slate-300">{item.blockchainInfo.blockHeight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timestamp:</span>
                        <span className="text-slate-300">{item.blockchainInfo.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="lg:w-2/3 p-6 overflow-x-auto">
                  <h4 className="font-semibold text-blue-200 mb-6">全生命周期记录</h4>
                  <div className="relative">
                    {/* Horizontal Line */}
                    <div className="absolute top-4 left-0 w-full h-0.5 bg-blue-900/50 -z-10"></div>
                    
                    <div className="flex gap-8 min-w-max pb-4">
                      {item.timeline.map((event, index) => (
                        <div key={index} className="relative flex flex-col items-center w-40 text-center group">
                          <div className="w-9 h-9 rounded-full bg-slate-900 border-2 border-blue-500 text-blue-400 flex items-center justify-center z-10 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                            {getStageIcon(event.stage)}
                          </div>
                          
                          <div className="mt-4 space-y-1">
                            <div className="text-sm font-bold text-white">{event.title}</div>
                            <div className="text-xs text-blue-300">{event.date.split(' ')[0]}</div>
                            <div className="text-xs text-slate-500">{event.location}</div>
                            <div className="text-xs text-slate-400 mt-2 px-2 py-1 bg-slate-800/50 rounded border border-slate-700/50 min-h-[40px] flex items-center justify-center">
                              {event.details}
                            </div>
                            {event.hash && (
                              <div className="text-[10px] text-slate-600 font-mono mt-1 truncate w-full" title={`Hash: ${event.hash}`}>
                                {event.hash}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trace;

import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { getQualityAnalysis, type QualityData } from '@/api/admin/analysis';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bug, Thermometer } from "lucide-react";

const QualityAnalysis = () => {
  const [data, setData] = useState<QualityData | null>(null);
  const [loading, setLoading] = useState(true);
  
  const correlationChartRef = useRef<HTMLDivElement>(null);
  const pestChartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getQualityAnalysis();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch quality analysis:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!data || loading) return;

    // Correlation Chart (Scatter)
    if (correlationChartRef.current) {
      const chart = echarts.init(correlationChartRef.current);
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          formatter: (params: any) => `温度: ${params.value[0].toFixed(1)}℃<br/>评分: ${params.value[1].toFixed(1)}`
        },
        xAxis: {
          type: 'value',
          name: '温度 (℃)',
          scale: true,
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94a3b8' },
          splitLine: { lineStyle: { color: '#1e293b' } }
        },
        yAxis: {
          type: 'value',
          name: '评分',
          scale: true,
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94a3b8' },
          splitLine: { lineStyle: { color: '#1e293b' } }
        },
        series: [{
          type: 'scatter',
          symbolSize: 10,
          data: data.correlation.map(item => [item.temperature, item.score]),
          itemStyle: {
            color: '#3b82f6',
            shadowBlur: 10,
            shadowColor: 'rgba(59, 130, 246, 0.5)'
          }
        }]
      };
      chart.setOption(option);
      
      const handleResize = () => chart.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        chart.dispose();
      };
    }
  }, [data, loading]);

  useEffect(() => {
    if (!data || loading) return;

    // Pest Chart
    if (pestChartRef.current) {
      const chart = echarts.init(pestChartRef.current);
      // Group data by pest type for stacked bar or multi-series
      const months = Array.from(new Set(data.pestAnalysis.map(d => d.month)));
      const pestTypes = Array.from(new Set(data.pestAnalysis.map(d => d.pestType)));
      
      const series = pestTypes.map(type => {
        return {
          name: type,
          type: 'bar',
          stack: 'total',
          data: months.map(month => {
            const found = data.pestAnalysis.find(d => d.month === month && d.pestType === type);
            return found ? found.count : 0;
          })
        };
      });

      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' }
        },
        legend: {
          data: pestTypes,
          textStyle: { color: '#94a3b8' }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: months,
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94a3b8' }
        },
        yAxis: {
          type: 'value',
          name: '数量 (只)',
          axisLine: { lineStyle: { color: '#334155' } },
          splitLine: { lineStyle: { color: '#1e293b' } },
          axisLabel: { color: '#94a3b8' }
        },
        series: series
      };
      chart.setOption(option);

      const handleResize = () => chart.resize();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        chart.dispose();
      };
    }
  }, [data, loading]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">品质分析</h2>
      </div>

      {loading ? (
         <div className="text-blue-200">加载分析数据中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-slate-900/50 border-blue-900 text-blue-100 col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-red-400" />
                工艺参数关联分析 (温度 vs 评分)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div ref={correlationChartRef} className="h-[350px] w-full" />
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-900 text-blue-100 col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bug className="h-5 w-5 text-green-400" />
                病虫害发生规律分析
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div ref={pestChartRef} className="h-[350px] w-full" />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default QualityAnalysis;

import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { getProductionAnalysis, type ProductionData } from '@/api/admin/analysis';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Coins } from "lucide-react";

const ProductionAnalysis = () => {
  const [data, setData] = useState<ProductionData | null>(null);
  const [loading, setLoading] = useState(true);
  
  const yieldChartRef = useRef<HTMLDivElement>(null);
  const costChartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProductionAnalysis();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch production analysis:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!data || loading) return;

    // Yield Chart
    if (yieldChartRef.current) {
      const chart = echarts.init(yieldChartRef.current);
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'cross' }
        },
        legend: {
          data: data.yieldTrend.series.map(s => s.name),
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
          boundaryGap: false,
          data: data.yieldTrend.dates,
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94a3b8' }
        },
        yAxis: {
          type: 'value',
          axisLine: { lineStyle: { color: '#334155' } },
          splitLine: { lineStyle: { color: '#1e293b' } },
          axisLabel: { color: '#94a3b8' }
        },
        series: data.yieldTrend.series.map(s => ({
          name: s.name,
          type: 'line',
          smooth: true,
          areaStyle: { opacity: 0.1 },
          data: s.data
        }))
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

    // Cost Chart
    if (costChartRef.current) {
      const chart = echarts.init(costChartRef.current);
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' }
        },
        legend: {
          data: ['投入成本', '产出收益', 'ROI (%)'],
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
          data: data.costBenefit.labels,
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94a3b8' }
        },
        yAxis: [
          {
            type: 'value',
            name: '金额 (元)',
            axisLine: { lineStyle: { color: '#334155' } },
            splitLine: { lineStyle: { color: '#1e293b' } },
            axisLabel: { color: '#94a3b8' }
          },
          {
            type: 'value',
            name: 'ROI (%)',
            axisLine: { lineStyle: { color: '#334155' } },
            splitLine: { show: false },
            axisLabel: { color: '#94a3b8', formatter: '{value} %' }
          }
        ],
        series: [
          {
            name: '投入成本',
            type: 'bar',
            data: data.costBenefit.cost,
            itemStyle: { color: '#ef4444' }
          },
          {
            name: '产出收益',
            type: 'bar',
            data: data.costBenefit.revenue,
            itemStyle: { color: '#22c55e' }
          },
          {
            name: 'ROI (%)',
            type: 'line',
            yAxisIndex: 1,
            data: data.costBenefit.cost.map((c, i) => Math.round(((data.costBenefit.revenue[i] - c) / c) * 100)),
            itemStyle: { color: '#eab308' }
          }
        ]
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
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">生产分析</h2>
      </div>

      {loading ? (
         <div className="text-blue-200">加载分析数据中...</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-slate-900/50 border-blue-900 text-blue-100 col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-400" />
                产量趋势分析 (地块对比)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div ref={yieldChartRef} className="h-[350px] w-full" />
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-blue-900 text-blue-100 col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="h-5 w-5 text-amber-400" />
                成本收益分析 (每亩投入产出)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div ref={costChartRef} className="h-[350px] w-full" />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ProductionAnalysis;

import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { getMarketAnalysis, type MarketData } from '@/api/admin/analysis';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

const MarketAnalysis = () => {
  const [data, setData] = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(true);
  
  const priceChartRef = useRef<HTMLDivElement>(null);
  const forecastChartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getMarketAnalysis();
        if (res.code === 200) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch market analysis:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!data || loading) return;

    // Regional Price Chart (Bar)
    if (priceChartRef.current) {
      const chart = echarts.init(priceChartRef.current);
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: data.regionalPrices.map(p => p.region),
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94a3b8' }
        },
        yAxis: {
          type: 'value',
          name: '价格 (元/kg)',
          axisLine: { lineStyle: { color: '#334155' } },
          splitLine: { lineStyle: { color: '#1e293b' } },
          axisLabel: { color: '#94a3b8' }
        },
        series: [
          {
            name: '价格',
            type: 'bar',
            data: data.regionalPrices.map(p => ({
              value: p.price,
              itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: '#60a5fa' },
                  { offset: 1, color: '#1e40af' }
                ])
              }
            })),
            barWidth: '40%'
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

  useEffect(() => {
    if (!data || loading) return;

    // Sales Forecast Chart (Line)
    if (forecastChartRef.current) {
      const chart = echarts.init(forecastChartRef.current);
      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['实际销售', '预测销售'],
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
          data: data.salesForecast.dates,
          axisLine: { lineStyle: { color: '#334155' } },
          axisLabel: { color: '#94a3b8' }
        },
        yAxis: {
          type: 'value',
          name: '销量',
          axisLine: { lineStyle: { color: '#334155' } },
          splitLine: { lineStyle: { color: '#1e293b' } },
          axisLabel: { color: '#94a3b8' }
        },
        series: [
          {
            name: '实际销售',
            type: 'line',
            data: data.salesForecast.actual,
            itemStyle: { color: '#22c55e' },
            areaStyle: { opacity: 0.1, color: '#22c55e' }
          },
          {
            name: '预测销售',
            type: 'line',
            data: data.salesForecast.predicted,
            itemStyle: { color: '#a855f7' },
            lineStyle: { type: 'dashed' }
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
        <h2 className="text-2xl font-bold tracking-tight text-blue-100">市场看板</h2>
      </div>

      {loading ? (
         <div className="text-blue-200">加载市场数据中...</div>
      ) : (
        <>
          {/* Price Overview Cards */}
          <div className="grid gap-4 md:grid-cols-5">
            {data?.regionalPrices.map((item, index) => (
              <Card key={index} className="bg-slate-900/50 border-blue-900 text-blue-100">
                <CardContent className="p-4 flex flex-col items-center justify-center">
                  <div className="text-sm text-slate-400 mb-1">{item.region}</div>
                  <div className="text-xl font-bold mb-1">¥{item.price}</div>
                  <div className={`text-xs flex items-center ${
                    item.trend === 'up' ? 'text-red-400' : 
                    item.trend === 'down' ? 'text-green-400' : 'text-slate-400'
                  }`}>
                    {item.trend === 'up' && <ArrowUpRight className="h-3 w-3 mr-1" />}
                    {item.trend === 'down' && <ArrowDownRight className="h-3 w-3 mr-1" />}
                    {item.trend === 'stable' && <Minus className="h-3 w-3 mr-1" />}
                    {Math.abs(item.changeRate)}%
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-slate-900/50 border-blue-900 text-blue-100 col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-400" />
                  区域茶叶价格行情
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div ref={priceChartRef} className="h-[350px] w-full" />
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-blue-900 text-blue-100 col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-400" />
                  销售趋势预测
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div ref={forecastChartRef} className="h-[350px] w-full" />
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default MarketAnalysis;

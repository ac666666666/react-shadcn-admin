import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Viewer, CameraFlyTo, Entity, PolylineGraphics, EllipseGraphics, BillboardGraphics, CustomDataSource, GeoJsonDataSource, LabelGraphics } from 'resium';
import * as Cesium from 'cesium';
import { bd09towgs84 } from '../../utils/coordTransform';

// ----------------------------------------------------------------------
// 模拟茶园巡检路径数据 (BD-09 坐标)
// 路径：从种植基地 -> 加工中心 -> 仓储区
// ----------------------------------------------------------------------
const MOCK_BAIDU_ROUTE = [
  [121.508983,31.243406], [121.508543,31.243228], [121.507968,31.242966], [121.507025,31.242488], 
  [121.506333,31.242133], [121.505704,31.24177], [121.504932,31.241315], [121.504249,31.24089],  
  [121.503503,31.240404], [121.502848,31.239925], [121.50195,31.239308], [121.501168,31.238721], 
  [121.500513,31.238158], [121.499893,31.237625], [121.499318,31.237077], [121.498806,31.236521], 
  [121.498393,31.23595], [121.49807,31.235379], [121.497791,31.234839], [121.497567,31.234322], 
  [121.497405,31.233813], [121.497297,31.233319], [121.497243,31.232825], [121.497261,31.232339],
  [121.497333,31.231868], [121.497468,31.231413], [121.497675,31.230973], [121.497935,31.230556],
];

// POI 数据类型定义
interface POI {
  id: number;
  lat: number;
  lon: number;
  name: string;
  type: 'planting' | 'processing' | 'sensor' | 'storage';
  description: string;
  stats: {
    label: string;
    value: string;
  }[];
}

const POI_DATA: POI[] = [
  { 
    id: 1, lat: 31.235, lon: 121.495, name: "生态茶园一区", type: 'planting', 
    description: "高山云雾茶核心种植区，采用有机种植标准。",
    stats: [{ label: '种植面积', value: '500亩' }, { label: '预估产量', value: '12吨' }]
  },
  { 
    id: 2, lat: 31.225, lon: 121.485, name: "智能加工中心", type: 'processing', 
    description: "全自动化茶叶加工流水线，包含杀青、揉捻、干燥等工艺。",
    stats: [{ label: '日处理量', value: '5吨' }, { label: '设备数', value: '12台' }]
  },
  { 
    id: 3, lat: 31.238, lon: 121.505, name: "气象监测总站", type: 'sensor', 
    description: "实时监测茶园温湿度、光照、土壤墒情等环境数据。",
    stats: [{ label: '传感器', value: '24个' }, { label: '数据更新', value: '实时' }]
  },
  { 
    id: 4, lat: 31.215, lon: 121.490, name: "成品仓储物流园", type: 'storage', 
    description: "恒温恒湿成品仓库，配套现代化物流配送中心。",
    stats: [{ label: '库存容量', value: '500吨' }, { label: '今日出库', value: '2吨' }]
  },
   { 
    id: 5, lat: 31.230, lon: 121.470, name: "茶文化展示馆", type: 'planting', 
    description: "茶文化体验与产品展示中心，接待游客与客户。",
    stats: [{ label: '日均访客', value: '800人' }, { label: '展品数', value: '100+' }]
  },
];

// 模拟区域高亮数据 (GeoJSON Polygon) - 茶园核心区轮廓
const TEA_GARDEN_AREA_GEOJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "Tea Garden Core Area" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [121.490, 31.245], [121.510, 31.245], [121.520, 31.230], 
          [121.510, 31.215], [121.490, 31.215], [121.480, 31.230], [121.490, 31.245]
        ]]
      }
    }
  ]
};

// 模拟大量随机 POI 用于聚合演示 (如分布式传感器)
const CLUSTER_POIS = Array.from({ length: 200 }).map((_, i) => ({
  id: `cluster-${i}`,
  lon: 121.45 + Math.random() * 0.1,
  lat: 31.20 + Math.random() * 0.1,
  type: i % 2 === 0 ? 'planting' : 'sensor'
}));

// ... (createIconImage remains same)
const createIconImage = (color: string) => {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 80;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // 阴影
  ctx.shadowColor = color;
  ctx.shadowBlur = 15;

  // 外部圆
  ctx.beginPath();
  ctx.arc(32, 32, 20, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 20, 40, 0.8)';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();

  // 内部圆心
  ctx.beginPath();
  ctx.arc(32, 32, 8, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  // 底部尖角
  ctx.beginPath();
  ctx.moveTo(20, 48);
  ctx.lineTo(32, 75);
  ctx.lineTo(44, 48);
  ctx.fillStyle = color;
  ctx.fill();

  return canvas.toDataURL();
};

const TeaGardenMap: React.FC = () => {
  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const clusterDataSourceRef = useRef<any>(null);

  useEffect(() => {
    if (clusterDataSourceRef.current?.cesiumElement) {
        const dataSource = clusterDataSourceRef.current.cesiumElement;
        dataSource.clustering.enabled = true;
        dataSource.clustering.pixelRange = 15;
        dataSource.clustering.minimumClusterSize = 3;
        dataSource.clustering.clusterBillboards = true;
        dataSource.clustering.clusterLabels = true;
        dataSource.clustering.clusterPoints = true;
    }
  }, []);

  const [selectedPOI, setSelectedPOI] = useState<POI | null>(null);

  // 预生成图标资源
  const icons = useMemo(() => ({
    planting: createIconImage('#00f2ff'), // 蓝
    processing: createIconImage('#7000ff'),    // 紫
    sensor: createIconImage('#00ff9d'), // 绿
    storage: createIconImage('#ff0055'),    // 红
  }), []);

  // 计算转换后的路径坐标 (BD09 -> WGS84)
  const routePositions = useMemo(() => {
    return MOCK_BAIDU_ROUTE.map(([lon, lat]) => {
        const [wgsLon, wgsLat] = bd09towgs84(lon, lat);
        return Cesium.Cartesian3.fromDegrees(wgsLon, wgsLat, 10); // 略微抬高避免穿模
    });
  }, []);

  useEffect(() => {
    if (viewerRef.current) {
      const viewer = viewerRef.current;
      // 隐藏默认的天空盒和太阳/月亮，使用纯色背景或自定义背景
      if (viewer.scene.skyBox) {
        viewer.scene.skyBox.show = false;
      }
      if (viewer.scene.sun) {
          viewer.scene.sun.show = false;
      }
      viewer.scene.backgroundColor = Cesium.Color.fromCssColorString('#020b20');
      viewer.scene.globe.baseColor = Cesium.Color.fromCssColorString('#020b20');
      viewer.scene.globe.enableLighting = true;
    }
  }, []);

  // 聚合配置
  // const clusterOptions = {
  //   enabled: true,
  //   pixelRange: 15,
  //   minimumClusterSize: 3,
  //   clusterBillboards: true,
  //   clusterLabels: true,
  //   clusterPoints: true,
  // };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Viewer 
        ref={(e) => {
          if (e && e.cesiumElement) {
            viewerRef.current = e.cesiumElement;
          }
        }}
        full 
        timeline={false} 
        animation={false}
        homeButton={false}
        navigationHelpButton={false}
        baseLayerPicker={false} 
        geocoder={false}
        sceneModePicker={false}
        fullscreenButton={false}
        scene3DOnly={true}
        // 禁用默认选择指示器
        selectionIndicator={false}
        infoBox={false}
      >
        {/* 移除城市建筑模型，使用默认地形或影像 */}
        
        <CameraFlyTo 
          destination={Cesium.Cartesian3.fromDegrees(121.495, 31.235, 1500)}
          orientation={{
            heading: Cesium.Math.toRadians(0),
            pitch: Cesium.Math.toRadians(-45),
            roll: 0.0,
          }}
          duration={3} 
        />

        {/* -------------------- 区域高亮 (GeoJSON) -------------------- */}
        <GeoJsonDataSource 
          data={TEA_GARDEN_AREA_GEOJSON}
          stroke={Cesium.Color.fromCssColorString("#00f2ff")}
          strokeWidth={3}
          fill={Cesium.Color.fromCssColorString("#00f2ff").withAlpha(0.1)}
          clampToGround={true}
        />

        {/* -------------------- 点聚合演示 -------------------- */}
        <CustomDataSource 
            name="clusterData" 
            ref={clusterDataSourceRef}
        >
           {CLUSTER_POIS.map(p => (
             <Entity
                key={p.id}
                position={Cesium.Cartesian3.fromDegrees(p.lon, p.lat, 100)}
             >
                <BillboardGraphics 
                  image={p.type === 'planting' ? icons.planting : icons.sensor}
                  scale={0.5}
                  color={Cesium.Color.WHITE.withAlpha(0.8)}
                  verticalOrigin={Cesium.VerticalOrigin.BOTTOM}
                />
             </Entity>
           ))}
        </CustomDataSource>

        {/* -------------------- 百度地图真实路网演示 -------------------- */}
        
        {/* 1. 静态路网轨迹线 (底色) */}
        <Entity>
            <PolylineGraphics 
                positions={routePositions}
                width={8}
                material={new Cesium.PolylineOutlineMaterialProperty({
                    color: Cesium.Color.fromCssColorString('#0055ff').withAlpha(0.4),
                    outlineColor: Cesium.Color.fromCssColorString('#00f2ff').withAlpha(0.6),
                    outlineWidth: 2
                })}
            />
        </Entity>

        {/* 2. 动态巡逻车模拟 (流光特效) */}
        <Entity>
             <PolylineGraphics 
                positions={routePositions}
                width={8}
                material={new Cesium.PolylineGlowMaterialProperty({
                    glowPower: 0.3,
                    color: Cesium.Color.fromCssColorString('#ffcc00')
                })}
            />
        </Entity>
        
        {/* 3. 模拟巡逻车实体 (在路径上移动) - 使用插值动画需要更复杂的逻辑，这里简化为头部光点 */}
        <PatrolVehicle route={routePositions} />
        
        {/* ----------------------------------------------------------- */}

        {/* 飞线 */}
        {Array.from({ length: 20 }).map((_, i) => {
           const startLon = 121.49;
           const startLat = 31.23;
           const endLon = startLon + (Math.random() - 0.5) * 0.1;
           const endLat = startLat + (Math.random() - 0.5) * 0.1;
           return (
              <Entity key={i} name={`DataFlow-${i}`}>
                <PolylineGraphics 
                  positions={Cesium.Cartesian3.fromDegreesArrayHeights([
                    startLon, startLat, 0,
                    (startLon + endLon) / 2, (startLat + endLat) / 2, 500,
                    endLon, endLat, 0
                  ])}
                  width={2}
                  material={new Cesium.PolylineGlowMaterialProperty({
                    glowPower: 0.2,
                    color: Cesium.Color.fromCssColorString('#00f2ff')
                  })}
                />
              </Entity>
           )
        })}

        <RadarWave lon={121.49} lat={31.23} color="#00f2ff" />

        {/* 渲染 POI 列表 */}
        {POI_DATA.map(poi => (
          <FloatingPOI 
            key={poi.id} 
            data={poi} 
            icon={icons[poi.type]} 
            onClick={() => setSelectedPOI(poi)}
          />
        ))}

      </Viewer>

      {/* POI 详情弹窗 */}
      {selectedPOI && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '300px',
          background: 'rgba(6, 20, 40, 0.95)',
          border: '1px solid #00f2ff',
          boxShadow: '0 0 20px rgba(0, 242, 255, 0.3)',
          padding: '20px',
          zIndex: 100,
          borderRadius: '8px',
          color: '#fff',
          backdropFilter: 'blur(10px)'
        }}>
           {/* 弹窗标题 */}
           <div style={{ 
             display: 'flex', justifyContent: 'space-between', alignItems: 'center',
             borderBottom: '1px solid rgba(0, 242, 255, 0.3)', paddingBottom: '10px', marginBottom: '15px'
           }}>
             <h3 style={{ margin: 0, color: '#00f2ff', fontSize: '18px', fontFamily: '"Orbitron", sans-serif' }}>
               {selectedPOI.name}
             </h3>
             <button 
               onClick={() => setSelectedPOI(null)}
               style={{ 
                 background: 'transparent', border: 'none', color: '#fff', fontSize: '20px', cursor: 'pointer',
                 opacity: 0.7 
               }}
             >×</button>
           </div>
           
           {/* 内容 */}
           <p style={{ fontSize: '14px', lineHeight: '1.6', opacity: 0.9, marginBottom: '20px' }}>
             {selectedPOI.description}
           </p>
           
           {/* 统计数据 */}
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
             {selectedPOI.stats.map((stat, idx) => (
               <div key={idx} style={{ background: 'rgba(0, 242, 255, 0.1)', padding: '10px', borderRadius: '4px' }}>
                 <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{stat.label}</div>
                 <div style={{ fontSize: '16px', color: '#00f2ff', fontWeight: 'bold' }}>{stat.value}</div>
               </div>
             ))}
           </div>
           
           {/* 接入百度 API 的提示 */}
           <div style={{ marginTop: '15px', paddingTop: '10px', borderTop: '1px dashed rgba(255,255,255,0.2)', fontSize: '12px', color: '#aaa' }}>
             <span style={{ color: '#00f2ff' }}>📍 物联网传感器:</span> 已获取该区域微气候数据：适宜
           </div>

           {/* 装饰角标 */}
           <div style={{ position: 'absolute', top: -1, left: -1, width: 10, height: 10, borderTop: '2px solid #00f2ff', borderLeft: '2px solid #00f2ff' }} />
           <div style={{ position: 'absolute', bottom: -1, right: -1, width: 10, height: 10, borderBottom: '2px solid #00f2ff', borderRight: '2px solid #00f2ff' }} />
        </div>
      )}
    </div>
  );
};

// 辅助组件：沿着路径移动的巡逻车
const PatrolVehicle: React.FC<{ route: Cesium.Cartesian3[] }> = ({ route }) => {
    // 这里由于 Cesium 的时间轴默认是静止或不匹配的，我们需要在组件内手动推进动画
    // 或者简单一点：仅渲染一个位置随时间变化的点（CallbackProperty）
    // 为了简化，我们使用 CallbackProperty 模拟一个循环跑动的点
    
    const [progress, setProgress] = useState(0);
    
    // 实时更新位置
    const currentPos = useMemo(() => {
        // 简单线性插值
        const totalSegments = route.length - 1;
        const currentSegmentIndex = Math.floor(progress * totalSegments);
        const nextSegmentIndex = Math.min(currentSegmentIndex + 1, totalSegments);
        const segmentProgress = (progress * totalSegments) - currentSegmentIndex;
        
        if (currentSegmentIndex >= route.length) return route[route.length - 1];

        const p1 = route[currentSegmentIndex];
        const p2 = route[nextSegmentIndex];
        
        // 简单的线性混合
        return Cesium.Cartesian3.lerp(p1, p2, segmentProgress, new Cesium.Cartesian3());
    }, [progress, route]);

    useFrameLoop((delta) => {
        setProgress(p => {
            const newP = p + delta * 0.05; // 速度
            return newP > 1 ? 0 : newP;
        });
    });

    return (
        <Entity position={currentPos}>
            {/* 车辆图标 */}
            <BillboardGraphics 
                image="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmY2MwMCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4Ij48cGF0aCBkPSJNMTguOTIgNkg1LjA4TDQgMjJ2MWgzLjVsMS0zaDcuMWwxIDNoMy41di0xbC0xLjA4LTE2ek02Ljg1IDcuOTloMTAuM2wuODUgNkg2bC44NS02em0xMC4yOSA5LjAxSDYuODZ2LTEuNWgxMC4yOHYxLjV6Ii8+PC9zdmc+"
                scale={0.8}
                color={Cesium.Color.fromCssColorString('#ffcc00')}
            />
            {/* 标签 */}
            <LabelGraphics 
                text="茶园无人巡检车"
                font="12px sans-serif"
                fillColor={Cesium.Color.YELLOW}
                style={Cesium.LabelStyle.FILL_AND_OUTLINE}
                pixelOffset={new Cesium.Cartesian2(0, -25)}
                disableDepthTestDistance={Number.POSITIVE_INFINITY}
            />
        </Entity>
    )
}

// 简单的 RAF hook
const useFrameLoop = (callback: (delta: number) => void) => {
    const requestRef = useRef<number>(null);
    const previousTimeRef = useRef<number>(null);

    const animate = (time: number) => {
        if (previousTimeRef.current !== undefined && previousTimeRef.current !== null) {
            const deltaTime = (time - previousTimeRef.current) / 1000;
            callback(deltaTime);
        }
        previousTimeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    }

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current!);
    }, []);
}

// ... (RadarWave and FloatingPOI remain same)
const RadarWave: React.FC<{lon: number, lat: number, color: string}> = ({ lon, lat, color }) => {
  // Use time-based radius to ensure consistency between semiMajorAxis and semiMinorAxis calls
  const radiusProperty = new Cesium.CallbackProperty((time, _result) => {
      if (!time) return 100;
      const timeMs = Cesium.JulianDate.toDate(time).getTime();
      // Cycle every 2 seconds
      const progress = (timeMs % 2000) / 2000;
      return 100 + progress * 1400; // Range: 100 to 1500
  }, false);

  return (
    <Entity position={Cesium.Cartesian3.fromDegrees(lon, lat)}>
      <EllipseGraphics 
        semiMajorAxis={radiusProperty}
        semiMinorAxis={radiusProperty}
        material={new Cesium.ColorMaterialProperty(Cesium.Color.fromCssColorString(color).withAlpha(0.3))}
        height={10} 
      />
    </Entity>
  )
}

// 辅助组件：悬浮 POI (Icon + Label + Animation)
const FloatingPOI: React.FC<{ data: POI; icon: string; onClick: () => void }> = ({ data, icon, onClick }) => {
    // 基础高度
    const BASE_HEIGHT = 250; 
    
    // 使用 CallbackProperty 实现位置动态上下浮动
    const positionProperty = new Cesium.CallbackProperty((time, _result) => {
        if (!time) return Cesium.Cartesian3.fromDegrees(data.lon, data.lat, BASE_HEIGHT);
        // 利用正弦波制造浮动效果，不同 id 错开相位
        const offset = Math.sin(Cesium.JulianDate.toDate(time).getTime() / 800 + data.id) * 20;
        return Cesium.Cartesian3.fromDegrees(data.lon, data.lat, BASE_HEIGHT + offset);
    }, false) as any;

    // 动态连线
    const linePositions = new Cesium.CallbackProperty((time, _result) => {
        if (!time) return [
            Cesium.Cartesian3.fromDegrees(data.lon, data.lat, 0),
            Cesium.Cartesian3.fromDegrees(data.lon, data.lat, BASE_HEIGHT)
        ];
        const offset = Math.sin(Cesium.JulianDate.toDate(time).getTime() / 800 + data.id) * 20;
        return [
            Cesium.Cartesian3.fromDegrees(data.lon, data.lat, 0),
            Cesium.Cartesian3.fromDegrees(data.lon, data.lat, BASE_HEIGHT + offset)
        ];
    }, false) as any;

    return (
        <Entity 
          position={positionProperty} 
          onClick={onClick}
          description={data.description} // Cesium 原生信息框备用
        >
            {/* 连线 */}
            <PolylineGraphics 
                positions={linePositions}
                width={1}
                material={Cesium.Color.fromCssColorString('#00f2ff').withAlpha(0.4)}
            />
            
            {/* 图标 */}
            <BillboardGraphics 
                image={icon}
                scale={0.8}
                verticalOrigin={Cesium.VerticalOrigin.BOTTOM}
                pixelOffset={new Cesium.Cartesian2(0, -10)} // 微调让针尖对准线
                disableDepthTestDistance={Number.POSITIVE_INFINITY} // 防止遮挡
                color={Cesium.Color.WHITE}
            />

            {/* 文字标签 */}
            <LabelGraphics 
                text={data.name} 
                font="bold 16px Orbitron, sans-serif" 
                fillColor={Cesium.Color.WHITE}
                style={Cesium.LabelStyle.FILL_AND_OUTLINE}
                outlineColor={Cesium.Color.BLACK}
                outlineWidth={4}
                verticalOrigin={Cesium.VerticalOrigin.TOP}
                pixelOffset={new Cesium.Cartesian2(0, 5)}
                disableDepthTestDistance={Number.POSITIVE_INFINITY}
                distanceDisplayCondition={new Cesium.DistanceDisplayCondition(0, 8000)} // 远了不显示文字
            />
        </Entity>
    )
}

export default TeaGardenMap;

import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';

interface CesiumMapProps {
  className?: string;
  center?: { lng: number; lat: number; height: number };
}

const CesiumMap: React.FC<CesiumMapProps> = ({ className, center = { lng: 120.15, lat: 30.28, height: 1000 } }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Cesium Viewer
    // Note: In a real app, you need a valid Cesium Ion Token.
    // For now, we'll try to run without one or use default if configured globally.
    // Ideally set: Cesium.Ion.defaultAccessToken = 'YOUR_TOKEN';
    
    const viewer = new Cesium.Viewer(containerRef.current, {
      terrainProvider: undefined, // Use default
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      vrButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: true,
      sceneModePicker: false,
      selectionIndicator: true,
      timeline: false,
      navigationHelpButton: false,
      navigationInstructionsInitiallyVisible: false,
      creditContainer: document.createElement('div'), // Hide credit
    });

    viewerRef.current = viewer;

    // Set initial camera view
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(center.lng, center.lat, center.height),
      orientation: {
        heading: Cesium.Math.toRadians(0.0),
        pitch: Cesium.Math.toRadians(-45.0),
        roll: 0.0,
      },
    });

    // Add some sample entities (Tea Garden Plots)
    const entities = [
      {
        name: '一号茶园',
        color: Cesium.Color.GREEN.withAlpha(0.5),
        positions: [
          120.148, 30.281,
          120.152, 30.281,
          120.152, 30.278,
          120.148, 30.278,
        ]
      },
      {
        name: '二号茶园',
        color: Cesium.Color.TEAL.withAlpha(0.5),
        positions: [
          120.153, 30.282,
          120.156, 30.282,
          120.156, 30.279,
          120.153, 30.279,
        ]
      }
    ];

    entities.forEach(ent => {
      viewer.entities.add({
        name: ent.name,
        polygon: {
          hierarchy: Cesium.Cartesian3.fromDegreesArray(ent.positions),
          material: ent.color,
          outline: true,
          outlineColor: Cesium.Color.WHITE,
        }
      });
      
      // Add label
      const centerLng = (ent.positions[0] + ent.positions[2]) / 2;
      const centerLat = (ent.positions[1] + ent.positions[5]) / 2;
      
      viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(centerLng, centerLat),
        label: {
          text: ent.name,
          font: '14px sans-serif',
          fillColor: Cesium.Color.WHITE,
          style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          outlineWidth: 2,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(0, -10),
        }
      });
    });

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [center]);

  return (
    <div 
      ref={containerRef} 
      className={`w-full h-full rounded-xl overflow-hidden border border-blue-900 bg-slate-950 relative ${className}`}
    >
      <div className="absolute top-4 right-4 z-10 bg-slate-900/80 backdrop-blur p-2 rounded border border-slate-700 text-xs text-white">
        <div>经度: {center.lng}</div>
        <div>纬度: {center.lat}</div>
      </div>
    </div>
  );
};

export default CesiumMap;

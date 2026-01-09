import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Canvas } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { message } from 'antd';
import { 
  FormatPainterOutlined, 
  ScissorOutlined,
  ShoppingOutlined,
  CloudOutlined,
  CompassOutlined,
  SunOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  ExperimentOutlined,
  ArrowLeftOutlined
} from '@ant-design/icons';

// Types
import type { PlotStatus, PlantType, ToolType, WeatherType, PlotData, Inventory } from '@/components/DigitalTwin/types';

// Components
import { Tree, House, Road, Fence } from '@/components/DigitalTwin/Models';
import { WalkingAnimal } from '@/components/DigitalTwin/Animals';
import { WeatherParticles, ThunderEffect } from '@/components/DigitalTwin/Weather';
import { RTSControls } from '@/components/DigitalTwin/Controls';
import { WalkingFarmer } from '@/components/DigitalTwin/Characters';
import { PlotMesh } from '@/components/DigitalTwin/PlotMesh';
import { ShopModal } from '@/components/DigitalTwin/ShopModal';

// --- Styled Components (UI Overlay) ---

const PageContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background: #020b20;
  position: relative;
  overflow: hidden;
`;

const UIOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
`;

const BackButton = styled.button`
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(0, 10, 30, 0.6);
  border: 1px solid rgba(0, 242, 255, 0.3);
  color: #00f2ff;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Orbitron', sans-serif;
  z-index: 100;
  transition: all 0.3s;
  pointer-events: auto;

  &:hover {
    background: rgba(0, 242, 255, 0.2);
    box-shadow: 0 0 15px rgba(0, 242, 255, 0.3);
  }
`;

const Header = styled.div`
  position: absolute;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 20px;
  background: rgba(0, 10, 30, 0.8);
  padding: 10px 30px;
  border-radius: 20px;
  border: 1px solid rgba(0, 242, 255, 0.3);
  pointer-events: auto;
  backdrop-filter: blur(5px);
`;

const StatItem = styled.div`
  color: #fff;
  font-family: 'Orbitron', monospace;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;

  strong {
    color: #00f2ff;
    font-size: 20px;
  }
`;

const Toolbar = styled.div`
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 15px;
  background: rgba(0, 10, 30, 0.8);
  padding: 15px;
  border-radius: 15px;
  border: 1px solid rgba(0, 242, 255, 0.3);
  pointer-events: auto;
  backdrop-filter: blur(5px);
`;

const ToolButton = styled.button<{ $active: boolean; color?: string }>`
  background: ${props => props.$active ? 'rgba(0, 242, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'};
  border: 2px solid ${props => props.$active ? (props.color || '#00f2ff') : 'rgba(255, 255, 255, 0.1)'};
  color: ${props => props.$active ? '#fff' : '#aaa'};
  width: 70px;
  height: 70px;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: all 0.2s;
  position: relative;

  &:hover {
    background: rgba(0, 242, 255, 0.1);
    transform: translateY(-5px);
  }

  .icon {
    font-size: 24px;
    color: ${props => props.color || '#fff'};
  }
  
  .label {
    font-size: 10px;
  }

  .cost {
    font-size: 9px;
    color: #ffd700;
  }
`;

// --- Main Component ---

const DigitalTwin: React.FC = () => {
  const navigate = useNavigate();
  const [money, setMoney] = useState(2000);
  const [teaLeafs, setTeaLeafs] = useState(0);
  const [selectedTool, setSelectedTool] = useState<ToolType>(null);
  const [weather, setWeather] = useState<WeatherType>('sunny');
  const [shopVisible, setShopVisible] = useState(false);
  const [inventory, setInventory] = useState<Inventory>({
    seeds: {
      longjing: 5,
      tieguanyin: 5,
      baihao: 5
    },
    water: 2000, // 2000ml initial
    shovelDurability: 100 // 100%
  });
  
  // Initialize Grid (Expanded)
  const [plots, setPlots] = useState<PlotData[]>(() => {
    const initialPlots: PlotData[] = [];
    let id = 0;
    // 7 columns x 5 rows
    for(let x = -3; x <= 3; x++) {
      for(let z = -2; z <= 2; z++) {
        // Skip center row and column for roads
        if (x === 0 || z === 0) continue;
        
        initialPlots.push({
          id: id++,
          position: [x * 2.5, 0, z * 2.5], 
          status: 'empty',
          plantType: null,
          growth: 0,
          water: 20,
          health: 100
        });
      }
    }
    return initialPlots;
  });

  // Weather Cycle
  useEffect(() => {
    const timer = setInterval(() => {
       const r = Math.random();
       let next: WeatherType = 'sunny';
       if (r < 0.4) next = 'sunny';
       else if (r < 0.7) next = 'cloudy';
       else if (r < 0.9) next = 'rain';
       else next = 'thunder';
       
       setWeather(next);
       const map = { sunny: '晴天', cloudy: '阴天', rain: '下雨', thunder: '雷暴' };
       message.info(`天气变更为：${map[next]}`);
    }, 20000);
    return () => clearInterval(timer);
  }, []);

  // Game Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setPlots(currentPlots => 
        currentPlots.map(plot => {
          if (plot.status === 'growing' || plot.status === 'mature') {
            let { water, growth, health } = plot;
            let status = plot.status as PlotStatus;

            // Weather Effects
            if (weather === 'rain') {
               water = Math.min(100, water + 5);
               health = Math.max(0, health - 2); // Rain damages tea slightly
            } else if (weather === 'thunder') {
               water = Math.min(100, water + 10);
               health = Math.max(0, health - 5); // Thunder damages more
            } else if (weather === 'sunny') {
               water = Math.max(0, water - 2);
            } else { // cloudy
               water = Math.max(0, water - 1);
            }

            // Growth Logic
            if (health > 0) {
               if (status === 'growing') {
                  let growthRate = 1;
                  if (water > 20 && water < 90) growthRate = 2; // Optimal water
                  if (weather === 'sunny') growthRate += 1;
                  if (weather === 'cloudy') growthRate -= 0.5;
                  
                  growth = Math.min(100, growth + growthRate);
                  if (growth >= 100) status = 'mature';
               }
            } else {
               status = 'dead';
            }

            return { ...plot, water, growth, health, status };
          }
          return plot;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, [weather]);

  const handlePlotInteract = (id: number) => {
    if (!selectedTool) return;

    // Use current plots state directly instead of updater to avoid side effects in reducer
    const index = plots.findIndex(p => p.id === id);
    if (index === -1) return;
    
    const plot = plots[index];
    const newPlots = [...plots];

    if (selectedTool === 'water') {
      if (inventory.water >= 100) {
          newPlots[index] = { ...plot, water: 100 };
          setPlots(newPlots);
          setInventory(prev => ({ ...prev, water: prev.water - 100 }));
          message.success({ content: '浇水成功！(-100ml)', key: 'action_water' });
      } else {
          message.error({ content: '水不够了，请去商城购买！', key: 'action_no_water' });
      }
    } 
    else if (selectedTool === 'harvest') {
      if (inventory.shovelDurability <= 0) {
          message.error({ content: '铲子坏了，请去商城修复！', key: 'action_broken_shovel' });
          return;
      }

      if (plot.status === 'mature') {
        newPlots[index] = { ...plot, status: 'empty', growth: 0, plantType: null, health: 100 };
        setPlots(newPlots);
        
        const yieldAmount = Math.floor(Math.random() * 20) + 10;
        const revenue = yieldAmount * 15;
        
        setTeaLeafs(prev => prev + yieldAmount);
        setMoney(prev => prev + revenue);
        setInventory(prev => ({ ...prev, shovelDurability: Math.max(0, prev.shovelDurability - 5) }));
        message.success({ content: `收获 ${yieldAmount}kg 茶叶，获得 ${revenue} 金币`, key: 'action_harvest' });
      } else if (plot.status === 'dead') {
          newPlots[index] = { ...plot, status: 'empty', growth: 0, plantType: null, health: 100 };
          setPlots(newPlots);
          setInventory(prev => ({ ...prev, shovelDurability: Math.max(0, prev.shovelDurability - 5) }));
          message.success({ content: '清理了枯死的植物', key: 'action_clear' });
      } else {
        message.warning({ content: '还没有成熟哦', key: 'action_not_ready' });
      }
    }
    else if (selectedTool.startsWith('seed')) {
      if (plot.status === 'empty') {
        const type = selectedTool.split('_')[1] as keyof typeof inventory.seeds;
        
        if (inventory.seeds[type] > 0) {
          setInventory(prev => ({
              ...prev,
              seeds: {
                  ...prev.seeds,
                  [type]: prev.seeds[type] - 1
              }
          }));

          newPlots[index] = { 
            ...plot, 
            status: 'growing', 
            plantType: type as PlantType, 
            growth: 0, 
            water: 80,
            health: 100 
          };
          setPlots(newPlots);
          message.success({ content: '种植成功！', key: 'action_plant' });
        } else {
          message.error({ content: '种子不足，请去商城购买', key: 'action_no_seed' });
        }
      } else {
        message.warning({ content: '这里已经种了东西了', key: 'action_occupied' });
      }
    }
  };

  const weatherIcons = {
     sunny: <SunOutlined style={{ fontSize: '20px', color: '#ff9800' }} />,
     cloudy: <CloudOutlined style={{ fontSize: '20px', color: '#fff' }} />,
     rain: <CloudOutlined style={{ fontSize: '20px', color: '#00b0ff' }} />,
     thunder: <ThunderboltOutlined style={{ fontSize: '20px', color: '#7e57c2' }} />
  };
  const weatherNames = { sunny: '晴天', cloudy: '阴天', rain: '下雨', thunder: '雷暴' };

  return (
    <PageContainer>
      {/* 3D Scene */}
      <Canvas shadows camera={{ position: [0, 15, 15], fov: 45 }}>
        <Sky 
           sunPosition={weather === 'sunny' ? [50, 30, 50] : [0, 10, -50]} 
           turbidity={weather === 'sunny' ? 8 : 20}
           rayleigh={weather === 'sunny' ? 6 : 2}
        />
        <ambientLight intensity={weather === 'sunny' ? 0.5 : 0.2} />
        <directionalLight 
          position={[50, 30, 50]} 
          intensity={weather === 'sunny' ? 1.5 : 0.5} 
          castShadow 
          shadow-mapSize={[2048, 2048]}
        >
          <orthographicCamera attach="shadow-camera" args={[-20, 20, 20, -20]} />
        </directionalLight>
        
        <WeatherParticles weather={weather} />
        <ThunderEffect weather={weather} />

        <RTSControls />

        <group>
          {/* Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
            <planeGeometry args={[100, 100]} />
            <meshStandardMaterial color="#2E7D32" />
          </mesh>
          
          <Fence />

          {/* Roads */}
          <Road position={[0, 0.01, 0]} length={28} width={2} rotation={[-Math.PI/2, 0, 0]} /> {/* Main NS Road */}
          <Road position={[0, 0.01, 0]} length={2} width={40} rotation={[-Math.PI/2, 0, Math.PI/2]} /> {/* Main EW Road */}
          
          {/* Farmhouse Area */}
          <House position={[-12, 0, -10]} rotation={[0, Math.PI/4, 0]} />
          <House position={[12, 0, -10]} rotation={[0, -Math.PI/4, 0]} />
          
          {/* Sun */}
          <mesh position={[50, 30, 50]}>
            <sphereGeometry args={[4, 32, 32]} />
            <meshBasicMaterial color="#FFD700" />
          </mesh>

          {/* Decor - Trees */}
          {/* North Forest */}
          <Tree position={[-15, 0, -15]} />
          <Tree position={[-10, 0, -15]} />
          <Tree position={[-5, 0, -15]} />
          <Tree position={[0, 0, -16]} />
          <Tree position={[5, 0, -15]} />
          <Tree position={[10, 0, -15]} />
          <Tree position={[15, 0, -15]} />
          
          {/* South Forest */}
          <Tree position={[-15, 0, 15]} />
          <Tree position={[-10, 0, 15]} />
          <Tree position={[-5, 0, 16]} />
          <Tree position={[0, 0, 15]} />
          <Tree position={[5, 0, 16]} />
          <Tree position={[10, 0, 15]} />
          <Tree position={[15, 0, 15]} />

          {/* West Forest */}
          <Tree position={[-18, 0, -10]} />
          <Tree position={[-18, 0, -5]} />
          <Tree position={[-18, 0, 0]} />
          <Tree position={[-18, 0, 5]} />
          <Tree position={[-18, 0, 10]} />

          {/* East Forest */}
          <Tree position={[18, 0, -10]} />
          <Tree position={[18, 0, -5]} />
          <Tree position={[18, 0, 0]} />
          <Tree position={[18, 0, 5]} />
          <Tree position={[18, 0, 10]} />

          
          {/* Walking Farmers */}
          <WalkingFarmer initialPosition={[-5, 0, 5]} />
          <WalkingFarmer initialPosition={[5, 0, 5]} />
          <WalkingFarmer initialPosition={[0, 0, 6]} />
          <WalkingFarmer initialPosition={[-6, 0, -2]} />
          <WalkingFarmer initialPosition={[6, 0, -2]} />

          {/* Animals */}
          <WalkingAnimal type="chicken" initialPosition={[5, 0, 8]} />
          <WalkingAnimal type="chicken" initialPosition={[6, 0, 9]} />
          <WalkingAnimal type="chicken" initialPosition={[4, 0, 8]} />
          <WalkingAnimal type="chicken" initialPosition={[-5, 0, -8]} />
          <WalkingAnimal type="cow" initialPosition={[-8, 0, 8]} />
          <WalkingAnimal type="cow" initialPosition={[-10, 0, 7]} />

          {/* Plots */}
          {plots.map(plot => (
            <PlotMesh 
              key={plot.id} 
              data={plot} 
              onInteract={handlePlotInteract}
              selectedTool={selectedTool}
            />
          ))}
        </group>
      </Canvas>

      {/* UI Overlay */}
      <UIOverlay>
        <BackButton onClick={() => navigate('/')}>
          <ArrowLeftOutlined /> 返回首页
        </BackButton>
        
        <Header>
          <StatItem>
            <ShoppingOutlined style={{ fontSize: '20px', color: '#ffd700' }} />
            <span>资金: <strong>{money}</strong></span>
          </StatItem>
          <StatItem>
            <CloudOutlined style={{ fontSize: '20px', color: '#76ff03' }} />
            <span>茶叶: <strong>{teaLeafs}</strong></span>
          </StatItem>
          <StatItem>
            <ExperimentOutlined style={{ fontSize: '20px', color: '#00b0ff' }} />
            <span>水量: <strong>{inventory.water}ml</strong></span>
          </StatItem>
          <StatItem>
            <ToolOutlined style={{ fontSize: '20px', color: '#ff9800' }} />
            <span>铲子: <strong style={{ color: inventory.shovelDurability < 30 ? '#ff4d4f' : '#ff9800' }}>{inventory.shovelDurability}%</strong></span>
          </StatItem>
          <StatItem>
            {weatherIcons[weather]}
            <span>天气: <strong>{weatherNames[weather]}</strong></span>
          </StatItem>
          <StatItem>
             <CompassOutlined style={{ fontSize: '20px', color: '#00f2ff' }} />
             <span style={{ fontSize: '12px' }}>WASD 移动视角 | 鼠标旋转</span>
          </StatItem>
        </Header>

        <Toolbar>
          <ToolButton 
            $active={false}
            onClick={() => setShopVisible(true)}
            color="#ffd700"
          >
            <ShoppingOutlined className="icon" />
            <span className="label">商城</span>
          </ToolButton>

          <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)' }} />

          <ToolButton 
            $active={selectedTool === 'seed_longjing'} 
            onClick={() => setSelectedTool('seed_longjing')}
            color="#76ff03"
          >
            <CloudOutlined className="icon" />
            <span className="label">龙井</span>
            <span className="cost">x{inventory.seeds.longjing}</span>
          </ToolButton>

          <ToolButton 
            $active={selectedTool === 'seed_tieguanyin'} 
            onClick={() => setSelectedTool('seed_tieguanyin')}
            color="#00e676"
          >
            <CloudOutlined className="icon" />
            <span className="label">铁观音</span>
            <span className="cost">x{inventory.seeds.tieguanyin}</span>
          </ToolButton>

          <ToolButton 
            $active={selectedTool === 'seed_baihao'} 
            onClick={() => setSelectedTool('seed_baihao')}
            color="#b2ff59"
          >
             <CloudOutlined className="icon" />
            <span className="label">白毫</span>
            <span className="cost">x{inventory.seeds.baihao}</span>
          </ToolButton>

          <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)' }} />

          <ToolButton 
            $active={selectedTool === 'water'} 
            onClick={() => setSelectedTool('water')}
            color="#00b0ff"
          >
            <FormatPainterOutlined className="icon" />
            <span className="label">浇水壶</span>
          </ToolButton>

          <ToolButton 
            $active={selectedTool === 'harvest'} 
            onClick={() => setSelectedTool('harvest')}
            color="#ff9800"
          >
            <ScissorOutlined className="icon" />
            <span className="label">收获铲</span>
          </ToolButton>
        </Toolbar>
      </UIOverlay>

      <ShopModal 
        visible={shopVisible} 
        onClose={() => setShopVisible(false)}
        money={money}
        setMoney={setMoney}
        inventory={inventory}
        setInventory={setInventory}
      />
    </PageContainer>
  );
};

export default DigitalTwin;

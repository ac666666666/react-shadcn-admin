export type PlotStatus = 'empty' | 'growing' | 'mature' | 'dead';
export type PlantType = 'longjing' | 'tieguanyin' | 'baihao' | null;
export type ToolType = 'water' | 'harvest' | 'seed_longjing' | 'seed_tieguanyin' | 'seed_baihao' | null;
export type WeatherType = 'sunny' | 'cloudy' | 'rain' | 'thunder';

export interface PlotData {
  id: number;
  position: [number, number, number];
  status: PlotStatus;
  plantType: PlantType;
  growth: number; // 0-100
  water: number; // 0-100
  health: number; // 0-100
}

export interface Inventory {
  seeds: {
    longjing: number;
    tieguanyin: number;
    baihao: number;
  };
  water: number; // mL
  shovelDurability: number; // 0-100%
}

export interface Price {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Indicator {
  date: string;
  sma_20: number;
  ema_20: number;
}

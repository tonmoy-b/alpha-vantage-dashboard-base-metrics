import { NextResponse } from 'next/server';
import { Indicator } from '@/types/financials';

export async function GET() {
  const mockIndicators: Indicator[] = [
    { date: '2025-08-01', sma_20: 182, ema_20: 182.5 },
    { date: '2025-08-02', sma_20: 183.5, ema_20: 183.8 },
    { date: '2025-08-03', sma_20: 185, ema_20: 185.6 },
    { date: '2025-08-04', sma_20: 186.5, ema_20: 187 },
    { date: '2025-08-05', sma_20: 188, ema_20: 189 },
  ];
  return NextResponse.json({ indicators: mockIndicators });
}

// app/api/prices/route.ts
import { NextResponse } from 'next/server';
import { Price } from '@/types/financials';

export async function GET() {
  const mockPrices: Price[] = [
    {
      date: '2025-08-01',
      open: 180,
      high: 185,
      low: 178,
      close: 183,
      volume: 50000000,
    },
    {
      date: '2025-08-02',
      open: 183,
      high: 186,
      low: 182,
      close: 185,
      volume: 48000000,
    },
    {
      date: '2025-08-03',
      open: 185,
      high: 190,
      low: 184,
      close: 188,
      volume: 52000000,
    },
    {
      date: '2025-08-04',
      open: 188,
      high: 192,
      low: 187,
      close: 191,
      volume: 51000000,
    },
    {
      date: '2025-08-05',
      open: 191,
      high: 195,
      low: 190,
      close: 194,
      volume: 53000000,
    },
  ];
  return NextResponse.json({ data: mockPrices });
}

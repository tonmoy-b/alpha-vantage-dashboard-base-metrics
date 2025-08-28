'use client';

import { useEffect, useState } from 'react';
import { Price, Indicator } from '@/types/financials';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface MergedData {
  date: string;
  close: number;
  sma_20?: number | null;
  ema_20?: number | null;
}

export default function PricesChart() {
  const [prices, setPrices] = useState<MergedData[]>([]);

  useEffect(() => {
    async function fetchData() {
      const pricesRes = await fetch('/api/prices').then((r) => r.json());
      const indicatorsRes = await fetch('/api/indicators').then((r) =>
        r.json(),
      );

      const merged: MergedData[] = pricesRes.data.map((p: Price) => {
        const match: Indicator | undefined = indicatorsRes.indicators.find(
          (i: Indicator) => i.date === p.date,
        );
        return {
          date: p.date,
          close: p.close,
          sma_20: match?.sma_20 ?? null,
          ema_20: match?.ema_20 ?? null,
        };
      });

      setPrices(merged);
    }
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">AAPL Closing Price + SMA/EMA</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={prices}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="close" stroke="#8884d8" name="Close" />
          <Line
            type="monotone"
            dataKey="sma_20"
            stroke="#82ca9d"
            name="SMA 20"
          />
          <Line
            type="monotone"
            dataKey="ema_20"
            stroke="#ffc658"
            name="EMA 20"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

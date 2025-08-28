'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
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
import { X } from 'lucide-react';

interface StockData {
  date: string;
  [key: string]: number | string;
}

export default function Compare() {
  const [data, setData] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [symbols, setSymbols] = useState<string[]>(['AAPL', 'MSFT']);
  const [newSymbol, setNewSymbol] = useState('');

  useEffect(() => {
    if (symbols.length === 0) {
      setData([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    Promise.all(symbols.map((s) => axios.get(`/api/stocks?symbol=${s}`)))
      .then((responses) => {
        // Merge data by date
        const combined = responses[0].data.map((entry: any, idx: number) => {
          const row: StockData = { date: entry.date };
          responses.forEach((res, i) => {
            row[symbols[i]] = res.data[idx].close;
          });
          return row;
        });
        setData(combined);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [symbols]);

  const addSymbol = () => {
    const symbol = newSymbol.trim().toUpperCase();
    if (symbol && !symbols.includes(symbol)) {
      setSymbols([...symbols, symbol]);
    }
    setNewSymbol('');
  };

  const removeSymbol = (symbol: string) => {
    setSymbols(symbols.filter((s) => s !== symbol));
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Compare Stocks</h2>

      {/* Input + Add button */}
      <div className="flex items-center gap-2 mb-4">
        <input
          value={newSymbol}
          onChange={(e) => setNewSymbol(e.target.value)}
          placeholder="Enter symbol (e.g. TSLA)"
          className="p-2 border rounded"
        />
        <button
          onClick={addSymbol}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Stock
        </button>
      </div>

      {/* Selected symbols list */}
      <div className="flex gap-2 flex-wrap mb-6">
        {symbols.map((s) => (
          <span
            key={s}
            className="flex items-center gap-1 px-3 py-1 bg-gray-200 rounded-full"
          >
            {s}
            <button onClick={() => removeSymbol(s)} className="text-red-600">
              <X size={16} />
            </button>
          </span>
        ))}
      </div>

      {/* Chart */}
      {loading ? (
        <p>Loading...</p>
      ) : symbols.length === 0 ? (
        <p>No stocks selected</p>
      ) : (
        <div className="w-full h-[500px]">
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              {symbols.map((s, idx) => (
                <Line
                  key={s}
                  type="monotone"
                  dataKey={s}
                  stroke={
                    ['#8884d8', '#82ca9d', '#ff7300', '#ff0000', '#00bfff'][
                      idx % 5
                    ]
                  }
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

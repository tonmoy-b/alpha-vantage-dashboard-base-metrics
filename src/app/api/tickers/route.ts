import { NextResponse } from 'next/server';
import axios from 'axios';

//call AV-Api directly for quick testing indpdnt of backend/SF
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get('symbol') || 'AAPL';

  const apiKey = process.env.ALPHA_VANTAGE_KEY;
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`;

  const res = await axios.get(url);
  const raw = res.data['Time Series (Daily)'];

  const data = Object.entries(raw).map(([date, values]: any) => ({
    date,
    close: parseFloat(values['4. close']),
  }));

  // Return the latest 30 points
  return NextResponse.json(data.slice(0, 30).reverse());
}

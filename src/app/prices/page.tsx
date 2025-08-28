import PriceChart from "@/components/PriceChart";
import { Price } from "@/types/financials";

async function getData(): Promise<Price[]> {
    //fetch locally right now for testing
  const res = await fetch("http://localhost:3000/api/prices", {
    cache: "no-store", // always fetch fresh data
  });
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
}

export default async function PricesPage() {
  const data = await getData();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Stock Prices</h1>
      <PriceChart data={data} />
    </main>
  );
}

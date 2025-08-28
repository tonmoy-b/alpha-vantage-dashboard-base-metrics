import Link from 'next/link';

export default function Home() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Financial Data Dashboard</h1>
      <ul className="list-disc list-inside">
        <li>
          <Link href="/charts/prices">📈 Price Chart (with SMA/EMA)</Link>
        </li>
        <li>
          <Link href="/about">ℹ️ About</Link>
        </li>
      </ul>
    </div>
  );
}

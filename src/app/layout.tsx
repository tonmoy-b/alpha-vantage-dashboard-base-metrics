import './globals.css';
import Link from 'next/link';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <header className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
          <h1 className="text-xl font-bold">📊 Alpha Vantage Dashboard</h1>
          <nav className="space-x-4">
            <Link href="/">Dashboard</Link>
            <Link href="/compare">Compare</Link>
            <Link href="/portfolio">Portfolio</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}

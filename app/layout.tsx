import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Borno PHC Pulse', description: 'PHC monitoring dashboard for Borno State' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

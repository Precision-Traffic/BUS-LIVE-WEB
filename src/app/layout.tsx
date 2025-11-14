import type { Metadata } from 'next';
import './globals.css';
import QueryProvider from '@/lib/react-query/QueryProvider';

export const metadata: Metadata = {
  title: 'Bus Live Web',
  description: 'Bus Live Web Application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}

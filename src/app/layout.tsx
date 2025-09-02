import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '新应用',
  description: '由 Firebase Studio 生成',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

import { Sora } from 'next/font/google';
import './globals.css';

const sora = Sora({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sora',
});

export const metadata = {
  title: 'Student Monitor',
  description: 'Monitor student progress and identify who needs help',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={sora.className}>{children}</body>
    </html>
  );
}
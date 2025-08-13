import Navbar from '@/components/Navbar';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata = {
  title: 'E-Commerce Site',
  description: 'A simple Next.js e-commerce store'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}

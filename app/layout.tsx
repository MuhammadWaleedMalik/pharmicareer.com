import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/lib/AuthContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  icons: {"icon":"/pharmicareer.png"},

  title: "pharmicareer",
  description: 'Find and post healthcare jobs. Connect employers with top healthcare professionals worldwide.',
  keywords: 'healthcare jobs, pharmaceutical careers, clinical jobs, medical professionals',
  openGraph: {
    title: 'Healthecareer – Healthcare Job Portal',
    description: 'Find and post healthcare jobs. Connect employers with top healthcare professionals worldwide.',
    images: [{ url: '/hero-banner.png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1e293b',
                color: '#fff',
                border: '1px solid #334155',
                borderRadius: '12px',
                padding: '14px 18px',
                fontSize: '14px',
                fontWeight: '500',
              },
              success: {
                iconTheme: { primary: '#5CAFC5', secondary: '#fff' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#fff' },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next/metadata';
import { Inter } from 'next/font/google';
import { NextAuthProvider } from '../components/providers/NextAuthProvider';
import { AuthProvider } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import { ThemeProvider } from '../components/providers/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BlogApp - Share Your Stories',
  description: 'A modern blogging platform built with Next.js, NextAuth, and MongoDB',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextAuthProvider>
            <AuthProvider>
              <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <Navbar />
                <main>{children}</main>
              </div>
            </AuthProvider>
          </NextAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#050a0f',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  title: 'Sadha N — Software Developer | Java Full Stack Developer',
  description:
    'Portfolio of Sadha N, Software Developer and Java Full Stack Developer specializing in Java, Spring, Spring Boot, Hibernate, Servlets, JSP, JDBC, React.js, Tailwind CSS, and MySQL.',
  keywords: [
    'Sadha N',
    'Java Full Stack Developer',
    'Software Developer',
    'Spring Boot',
    'Hibernate',
    'React.js',
    'MySQL',
    'Bengaluru',
  ],
  authors: [{ name: 'Sadha N' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Sadha N — Software Developer | Java Full Stack Developer',
    description:
      'B.E. Computer Science & Engineering graduate (2026) and Software Development Intern at TAP Academy building full-stack Java web applications.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-obsidian text-cream antialiased selection:bg-amberwarm/30 selection:text-orange-50">
        {children}
      </body>
    </html>
  );
}

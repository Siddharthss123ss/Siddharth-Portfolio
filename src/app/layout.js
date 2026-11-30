import './globals.css';

export const metadata = {
  title: 'Siddharth Singh | Junior DevOps Engineer — Cloud & CI/CD',
  description:
    'Junior DevOps Engineer with MCA (2025) and hands-on AWS, GitHub Actions CI/CD, Docker, Kubernetes, Linux, and 3-Tier Web Architecture experience.',
  openGraph: {
    title: 'Siddharth Singh — Junior DevOps Engineer | Cloud & CI/CD',
    description:
      'Interactive Next.js DevOps portfolio featuring live CI/CD pipeline simulations, architecture blueprints, and ATS resume.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

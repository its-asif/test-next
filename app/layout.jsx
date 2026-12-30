import './globals.css';

export const metadata = {
  title: 'Simple Next.js App',
  description: 'A simple Next.js starter project',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

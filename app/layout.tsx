import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Local Home Fix | Fast HVAC & Garage Door Repair',
  description: 'Book trusted local techs for HVAC, garage door, and home repairs in underserved markets.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}

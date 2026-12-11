import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Қоңырау',
  description: 'Звонки лицея БИЛ: что идёт сейчас и сколько до звонка',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

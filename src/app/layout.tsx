import type { Metadata } from 'next';
import '@fontsource/geologica/400.css';
import '@fontsource/geologica/500.css';
import '@fontsource/geologica/600.css';
import '@fontsource/geologica/800.css';
import '@fontsource/prata/400.css';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { LiveProvider } from '@/components/LiveProvider';
import { loadScheduleData } from '@/lib/cached-data';

export const metadata: Metadata = {
  title: 'Қоңырау',
  description: 'Лицей-интернат «Білім-инновация» в Костанае: фото, учебный день, звонки и что идёт прямо сейчас',
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const data = await loadScheduleData();
  return (
    <html lang="ru">
      <body>
        <LiveProvider data={data}>
          <Header />
          <main>{children}</main>
          <Footer />
        </LiveProvider>
      </body>
    </html>
  );
}

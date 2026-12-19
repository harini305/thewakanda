import '@fontsource/philosopher/latin-400.css';
import '@fontsource/philosopher/latin-700.css';
import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import './globals.css';

export const metadata = {
  title: 'thewakanda Ubud | Private pool villas and suites in the rice fields',
  description: 'Book direct at thewakanda Ubud, A Pramana Experience: octagonal suites and private pool villas among the paddies of Sumampan, with Sumampan Restaurant, Madu Spa, daily activities and a shuttle to Ubud.',
  icons: { icon: '/img/emblem.png' },
};
export const viewport = { themeColor: '#3E431C' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

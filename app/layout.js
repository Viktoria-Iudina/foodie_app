import MainHeader from '@/components/main-header/main-header';
import './globals.css'

export const metadata = {
  title: 'NextJS Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <MainHeader />
        {children}
      </body>
    </html>
  );
}

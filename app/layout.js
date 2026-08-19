import './globals.css';
import MainHeader from '@/components/mainHeader';

export const metadata = {
  title: 'NextJS App',
  description: 'Mt first NextJS app',
};

export default function RootLayout({children}){
  return(
    <html lang='en'>
      <body>
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
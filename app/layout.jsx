import './globals.css';
import Providers from './providers';

export const metadata = {
  title: 'AI SaaS Marketing Game',
  description: 'Gamified dashboard to simulate and optimize campaigns',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="container">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}

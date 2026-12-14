import { Outlet } from 'react-router-dom';
import MarqueeBar from './MarqueeBar';
import Header from './Header';
import Footer from './Footer';
import StickyCartBar from './StickyCartBar';
import Toast from './Toast';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-pageBg text-ink">
      <MarqueeBar />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <StickyCartBar />
      <Toast />
    </div>
  );
}

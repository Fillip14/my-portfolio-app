import { Outlet } from 'react-router-dom';
import { Header } from './header/Header';

export const Layout = () => {
  return (
    <div className="bg-olive-600 min-h-dvh">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

import { Outlet } from 'react-router-dom';
import { Header } from './header/Header';
import { classNames } from '../utils/className';

export const Layout = () => {
  return (
    <div className={classNames(['bg-olive-600', 'min-h-dvh'])}>
      <Header />
      <Outlet />
    </div>
  );
};

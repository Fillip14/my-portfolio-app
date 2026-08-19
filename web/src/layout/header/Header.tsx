import { classNames } from '../../utils/className';
import { Brand } from './Brand';
import { Navbar } from './Navbar';

export const Header = () => {
  return (
    <div
      className={classNames([
        'fixed top-0 inset-x-0',
        'h-16 md:h-20',
        'flex items-center justify-between',
        'px-3 md:px-6',
        'bg-olive-700',
      ])}
    >
      <Brand />
      <Navbar />
    </div>
  );
};

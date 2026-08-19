import { X, Menu } from 'lucide-react';
import { useState } from 'react';
import { classNames } from '../../utils/className';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center text-olive-300">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="cursor-pointer outline-none border-2 border-olive-700 focus-visible:border-white rounded-md"
        aria-expanded={isOpen}
        aria-controls="main-nav-menu"
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
      >
        {isOpen ? <X className="size-7 md:size-10" /> : <Menu className="size-7 md:size-10" />}
      </button>
      <ul
        id="main-nav-menu"
        className={classNames([
          'absolute right-0 top-full',
          'flex flex-col gap-2 px-3 pb-2 rounded-bl-md text-md',
          'bg-olive-700',
          'transition-all duration-200 ease-in',
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-100 pointer-events-none',
        ])}
      >
        <li>
          <a href="#sobre">Sobre</a>
        </li>
        <li>
          <a href="#projetos">Projetos</a>
        </li>
        <li>
          <a href="#contato">Contato</a>
        </li>
      </ul>
    </nav>
  );
};

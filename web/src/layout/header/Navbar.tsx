import { X, Menu } from 'lucide-react';
import { useState } from 'react';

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
    </nav>
  );
};

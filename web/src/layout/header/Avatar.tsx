import avatar from '../../assets/perfil.jpeg';
import { classNames } from '../../utils/className';

export const Avatar = () => {
  return (
    <a
      href="#"
      className={classNames([
        'shrink-0',
        'overflow-hidden rounded-full border-2 border-olive-700 outline-olive-700 ',
        'mt-4 size-16 outline-4',
        'md:mt-6 md:size-26 md:outline-10',
        'focus-visible:border-white',
      ])}
    >
      <img src={avatar} alt="Avatar" />
    </a>
  );
};

import avatar from '../assets/perfil.jpeg';

export const CircleAvatar = () => {
  return (
    <a
      href="#"
      className="size-13 shrink-0 overflow-hidden rounded-full outline-none border-2 border-olive-700 focus-visible:border-white md:size-18"
    >
      <img src={avatar} alt="Avatar" />
    </a>
  );
};
